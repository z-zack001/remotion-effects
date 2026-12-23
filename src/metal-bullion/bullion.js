// Original 22 ingots. Camera-space x, y, z, length, fall speed, initial rotation
// around X / Y / Z, spin, gold fraction. Units are pixels at the focal plane.
const ingots = [
  [-1050, -400, -760, 575, 345, 0.02, -0.2, 0.32, 0.15, 1],
  [-700, 187, -1040, 636, 313, -0.36, 0.27, -0.32, -0.23, 0.97],
  [-558, -86, -1020, 538, 251, 0.15, -0.46, -0.07, 0.024, 1],
  [-430, -670, -870, 547, 411, 0.38, 0.32, 1.77, -0.23, 1],
  [255, -580, -1440, 728, 350, 0.36, -0.32, 0.21, -0.05, 0.25],
  [55, -125, -1160, 350, 311, -0.34, 0.08, -1.34, -0.15, 0.25],
  [388, 386, -1240, 634, 384, -0.12, 0.48, 1.47, 0.37, 0.11],
  [863, -256, -710, 562, 343, 0.43, -0.29, -0.53, -0.26, 0],
  [990, 255, -700, 443, 275, -0.07, 0.39, -1.85, 0.32, 0.05],
  [666, 52, -880, 495, 203, 0.24, 0.19, 0.72, 0.34, 0],
  [1204, -780, -630, 455, 339, -0.46, 0.17, -0.36, 0.32, 0],
  [-893, 140, -445, 529, 322, -0.74, -0.08, -0.24, 0.36, 1],
  [-650, -536, -290, 491, 419, -0.39, 0.06, 1.86, -0.27, 0.97],
  [-746, 495, -172, 473, 457, -0.02, 0.13, 1.14, -0.31, 0.98],
  [-891, -150, -17, 557, 386, -0.2, -0.22, 1.73, 0.03, 1],
  [-886, -735, -9, 476, 387, 0.33, 0.18, 0.4, -0.14, 0.99],
  [-326, 410, -185, 531, 384, 0.21, 0.17, 1.94, -0.07, 0.64],
  [659, 490, -292, 587, 329, -0.2, 0, -0.04, -0.12, 0.07],
  [863, -141, -112, 660, 320, 0.28, -0.29, 1.75, -0.11, 0],
  [753, -582, 41, 551, 351, -0.19, 0.17, -0.38, 0.13, 0],
  [29, -165, 178, 716, 553, -0.41, 0.26, 1.06, -0.16, 0.33],
  [51, -837, 350, 803, 548, 0.22, -0.12, 0.115, -0.19, 0.46],
];

// One indexed, tapered cast bar shared by every instance. Sixteen rings around
// the perimeter roll the surface normals over the bevels and rounded corners.
function makeMesh() {
  const vertices = [],
    indices = [];
  const width = 0.304,
    halfDepth = 0.063,
    bevel = 0.0065,
    radius = width * 0.045;
  for (let j = 0; j < 16; j++) {
    const theta = ((j < 8 ? j - 7 : j - 8) * Math.PI) / 14;
    const side = j < 8 ? -1 : 1;
    const z = (halfDepth - bevel) * side + bevel * Math.sin(theta);
    const inset = bevel * (1 - Math.cos(theta)) + (z / halfDepth + 1) * 0.015 * width;
    const start = vertices.length / 6;
    for (let k = 0; k < 40; k++) {
      const corner = Math.floor(k / 10);
      const angle = ((corner + (k % 10) / 9) * Math.PI) / 2;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      const x = (corner === 0 || corner === 3 ? 1 : -1) * (0.5 - inset - radius);
      const y = (corner < 2 ? 1 : -1) * (width / 2 - inset - radius);
      vertices.push(
        x + radius * c,
        y + radius * s,
        z,
        c * Math.cos(theta),
        s * Math.cos(theta),
        Math.sin(theta),
      );
      const a = start + k,
        b = start + ((k + 1) % 40);
      if (j) indices.push(a - 40, a, b - 40, b - 40, a, b);
    }
  }
  for (const ring of [0, 15]) {
    const center = vertices.length / 6,
      sign = ring ? 1 : -1;
    vertices.push(0, 0, sign * halfDepth, 0, 0, sign);
    for (let k = 0; k < 40; k++) indices.push(center, 40 * ring + k, 40 * ring + ((k + 1) % 40));
  }
  return {vertices: new Float32Array(vertices), indices: new Uint16Array(indices)};
}

// The marks are an engraved height map, not text floating over the scene.
function stampTexture() {
  const atlas = document.createElement('canvas');
  atlas.width = 960;
  atlas.height = 576;
  const ctx = atlas.getContext('2d');
  ctx.strokeStyle = ctx.fillStyle = 'white';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = (s, x, y, size) => {
    ctx.font = 'bold ' + size + 'px Arial, sans-serif';
    ctx.fillText(s, x, y);
  };
  for (const gold of [true, false]) {
    for (const [radius, weight] of [
      [64, 6],
      [51, 2],
    ]) {
      ctx.beginPath();
      ctx.lineWidth = weight;
      ctx.arc(155, 144, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 4;
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.moveTo(126 + dx, 167);
      ctx.lineTo(155 + dx, 110);
      ctx.lineTo(183 + dx, 167);
      ctx.stroke();
    }
    label(gold ? 'FINE GOLD' : 'FINE SILVER', 454, 95, 36);
    label(gold ? '999.9' : '999', 454, 151, 61);
    label('1000 g', 454, 208, 33);
    label(gold ? 'A 08417' : 'S 20873', 774, 143, 29);
    ctx.translate(0, 288);
  }
  return atlas;
}

const vertexSource = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat3 rotation;
uniform vec3 center;
uniform float size;
uniform vec2 aperture;
out vec3 N, local, eye;
void main() {
  local = position * size;
  vec3 world = rotation * local + center;
  float zoom = 3100.0 / (3100.0 - world.z);
  gl_Position = vec4(world.xy * zoom / aperture, -world.z / 3000., 1.);
  eye = vec3(-world.xy * zoom, 3100.);
  N = rotation * normal;
}`;

const fragmentSource = `#version 300 es
precision highp float;
uniform sampler2D marks;
uniform mat3 rotation;
uniform float size, gold, time;
uniform vec3 center;
in vec3 N, local, eye;
out vec4 colour;
float line(float d, float w) { d /= w; return exp(-d*d); }
float noiseAt(ivec2 p) {
  uvec2 q = uvec2(p);
  uint i = q.x * 0x7ca1239bu + q.y * 0x8b92a15du;
  i ^= i >> 16; i *= 0x7feb352du; i ^= i >> 15; i *= 0x846ca68bu; i ^= i >> 16;
  return float(i) / 4294967296.0 - .5;
}
float grain(vec2 point) {
  ivec2 i = ivec2(floor(point));
  vec2 f = smoothstep(vec2(0.), vec2(1.), fract(point));
  return mix(mix(noiseAt(i), noiseAt(i+ivec2(1,0)), f.x),
    mix(noiseAt(i+ivec2(0,1)), noiseAt(i+ivec2(1)), f.x), f.y);
}
float stamp(vec2 uv) { return texture(marks,uv).a; }
void main() {
  vec2 p = local.xy;
  vec2 uv = p / (vec2(1., .304) * size) + .5;
  float patina = grain(p*.068) + grain(vec2(.037*p.x+.09*p.y,.95*p.y))*.37
               + grain(p*1.33)*.28;
  float fleck = grain(p*vec2(.56,.67));
  float shade = 1. + .085*patina + .09*fleck;
  vec3 n = normalize(normalize(N) + vec3(patina*.014, fleck*.023, 0.));
  float engraving = 0.;
  if (local.z > 0. && abs(uv.x-.5)<.4925 && abs(uv.y-.5)<.486) {
    vec2 t = vec2(uv.x,(uv.y + (gold > .52 ? 0. : 1.))*.5);
    vec2 dx = vec2(1.6/960.,0.), dy = vec2(0.,1.6/576.);
    float sx = stamp(t+dx)-stamp(t-dx), sy = stamp(t+dy)-stamp(t-dy);
    n = normalize(n + rotation * vec3(.18*sx, .21*sy, 0.));
    engraving = (sy + .66*sx)*13. - 3.2*stamp(t);
  }
  vec3 view = normalize(eye);
  vec3 refl = reflect(-view,n);
  float top = clamp(n.z,0.,1.);
  float band = refl.x + .27*refl.y + .06*sin(time*1.85);
  float env = 12. + 10.*top + 8.*max(0.,-refl.y) + 6.*max(0.,refl.z) + 8.*(uv.y-.5);
  env += 17.*line(band+.48,.29) + 11.*line(band+.64,.063);
  env += 10.*line(band-.35,.18) + 20.*line(band-.76,.08);
  env += 25.*line(refl.y+.75,.13) + 8.*line(refl.y-.89,.075);
  env -= 12.*line(band+.04,.11);
  env += 42.*line(band+.89,.026) + 36.*line(refl.y+.533,.026);
  env *= (.66+.34*top) * (top < .55 ? .77 : 1.);
  env = (env + engraving)*shade*(.72+.28*clamp((center.z+1200.)/1050.,0.,1.));
  vec3 tint = mix(vec3(.90,.895,.91),vec3(1.22,.91,.52),gold);
  float rim = pow(max(0.,1.-abs(dot(n,view))),2.5);
  colour = vec4((tint*max(5.,env)+vec3(1.,.97,.90)*(rim*17.+max(0.,env-55.)*.26))/255.,1.);
}`;

export function createBullionRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {antialias: true, alpha: true, preserveDrawingBuffer: true});
  if (!gl) throw new Error('金银条需要 WebGL 2。请在 Remotion 渲染时选择 swangle 或添加 --gl=swangle。');
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const u = {};
  for (const name of ['center', 'size', 'time', 'gold', 'rotation', 'aperture'])
    u[name] = gl.getUniformLocation(program, name);
  const {vertices, indices} = makeMesh();
  const vbo = gl.createBuffer(),
    ibo = gl.createBuffer(),
    texture = gl.createTexture();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  for (const attr of [0, 1]) {
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 3, gl.FLOAT, false, 24, attr * 12);
  }
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stampTexture());
  gl.enable(gl.DEPTH_TEST);
  // Draw nearer ingots first to avoid shading most hidden samples.
  const bars = ingots.slice().sort((a, b) => b[2] - a[2]);
  return {
    draw(progress) {
      if (gl.isContextLost()) throw new Error('金银条的 WebGL 上下文已失效，请降低并发后重新渲染。');
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // Match frames 0..27 of the 30 fps master, at ANY target frame count.
      const t = (progress * 27) / 30,
        a = t * 1.21;
      const scale = Math.max(canvas.width / 1920, canvas.height / 1080);
      gl.uniform2f(u.aperture, canvas.width / (2 * scale), -canvas.height / (2 * scale));
      gl.uniform1f(u.time, t);
      for (const [x, y, z, length, speed, ax, ay, az, spin, gold] of bars) {
        const A = ax + 0.18 * Math.sin(a * 1.5 + az),
          B = ay + 0.14 * a,
          C = az + a * spin;
        const ca = Math.cos(A),
          sa = Math.sin(A),
          cb = Math.cos(B),
          sb = Math.sin(B);
        const cc = Math.cos(C),
          sc = Math.sin(C);
        gl.uniformMatrix3fv(u.rotation, false, [
          cb * cc,
          cb * sc,
          -sb,
          sa * sb * cc - ca * sc,
          sa * sb * sc + ca * cc,
          sa * cb,
          ca * sb * cc + sa * sc,
          ca * sb * sc - sa * cc,
          ca * cb,
        ]);
        gl.uniform3f(u.center, x + 31 * a * Math.sin(az), y + speed * a + 68 * a * a, z);
        gl.uniform1f(u.size, length);
        gl.uniform1f(u.gold, gold);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }
      gl.flush();
    },
    dispose() {
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
