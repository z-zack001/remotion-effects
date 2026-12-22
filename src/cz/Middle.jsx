import React from 'react';

const full = { position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 };
const serif = '"Songti SC","Noto Serif SC","Times New Roman",serif';
const sans = '"PingFang SC","Noto Sans SC",sans-serif';
const narrow = '"Arial Narrow","Helvetica Neue","PingFang SC",sans-serif';
const box = (left, top, width, height, rest = {}) => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
  ...rest,
});
const glow = '0 0 10px #fff8, 0 0 42px #fff9';
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => x * x * (3 - 2 * x);
const split = (s, n) =>
  String(s || '')
    .split('|')
    .slice(0, n);
const fit = (s, w, size) =>
  Math.min(
    size,
    w /
      Math.max(
        1,
        [...s].reduce((v, c) => v + (c.charCodeAt(0) > 255 ? 1.1 : /[A-ZMW]/.test(c) ? 0.86 : 0.62), 0),
      ),
  );
function Word({ x, y, w, size = 62, children = '', style = {} }) {
  const s = String(children ?? '');
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        transform: 'translate(-50%,-50%)',
        fontFamily: serif,
        fontWeight: 600,
        fontSize: fit(s, w, size),
        lineHeight: 1.16,
        color: 'white',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {s}
    </div>
  );
}
function Stroke({ a, b, p, color = '#eee', width = 2, lit = false }) {
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={color}
      strokeWidth={width}
      pathLength={1}
      strokeDasharray="1"
      strokeDashoffset={1 - p}
      style={{ filter: lit ? 'drop-shadow(0 0 6px white)' : undefined }}
    />
  );
}
function Glyph({ group }) {
  const icon = (x, y, k) => (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke="#050609" strokeWidth={4}>
      <path d="M-47 58V30Q-47 7 0 7Q47 7 47 30V58Z" />
      <circle cy={-16} r={27} />
    </g>
  );
  return (
    <>
      {group && (
        <g opacity={group}>
          {icon(-45, -17, 0.8)}
          {icon(45, -17, 0.8)}
        </g>
      )}
      {icon(0, group * 11, 1 - 0.13 * group)}
    </>
  );
}
function Wash({ y = 0, x = 0, w = 620 }) {
  return (
    <div
      style={{
        ...full,
        background: `linear-gradient(90deg,#000 0px,#000e ${x + w - 220}px,#0000 ${x + w + 190}px)`,
        top: y,
      }}
    />
  );
}

export function Middle({
  id,
  p,
  accent = '#fff',
  title = '',
  detail = '',
  subtitle = '',
  mediaB = '',
  Media,
}) {
  const ramp = (a, b) => ease(clamp((p - a) / (b - a)));
  const n = Number(String(id).replace(/^CZ/, ''));
  const person = (x, y, k, filter) => (
    <Media slot="A" style={{ transform: `translate(${x - 960}px,${y - 540}px) scale(${k})`, filter }} />
  );
  const bw = 'grayscale(1) contrast(1.12)';
  if (n === 25) {
    const labels = split(title, 3),
      rise = ramp(0.27, 0.42),
      group = ramp(0.64, 0.76);
    const y = 512 - 205 * rise,
      active = p < 0.33 ? 0 : p < 0.68 ? 1 : 2;
    const points = [
      [674, 746],
      [960, 802],
      [1246, 746],
    ];
    return (
      <>
        {person(960, y, 0.36)}
        <svg style={full} fill={accent}>
          <Stroke a={[805, y + 25]} b={[706, y + 25]} p={ramp(0.03, 0.13)} />
          {points.map(([x, yy], i) => (
            <g key={i}>
              <Stroke a={[960, y + 213]} b={[x, yy - 74]} p={ramp(0.31, 0.44)} />
              <g transform={`translate(${x},${yy})`} opacity={ramp(0.38, 0.48)}>
                <Glyph group={group} />
              </g>
            </g>
          ))}
        </svg>
        <Word
          x={427}
          y={y + 24}
          w={520}
          size={88}
          style={{ textAlign: 'right', opacity: ramp(0.06, 0.14), letterSpacing: 4, color: accent }}
        >
          {labels[Math.min(active, labels.length - 1)]}
        </Word>
      </>
    );
  }
  if (n === 26) {
    const light = ramp(0.1, 0.155),
      show = ramp(0.64, 0.685);
    return (
      <>
        <div style={{ ...full, filter: 'blur(46px)', opacity: light }}>
          <div style={{ ...full, background: '#fff', clipPath: 'polygon(-2% 0, 47% 37%, 38% 117%)' }} />
          <div style={{ ...full, background: accent, clipPath: 'polygon(102% 0, 53% 37%, 62% 117%)' }} />
        </div>
        {person(960, 550, 1, bw + ' drop-shadow(0 0 22px #000a)')}
        {[title, detail].map((v, i) => {
          const lines =
            v.length > 4 ? [v.slice(0, Math.ceil(v.length / 2)), v.slice(Math.ceil(v.length / 2))] : [v];
          return lines.map((line, j) => (
            <Word
              key={i + '-' + j}
              x={i ? 1460 : 460}
              y={427 + (j - (lines.length - 1) / 2) * 81}
              w={362}
              size={78}
              style={{ color: '#09090c', fontWeight: 800, opacity: show }}
            >
              {line}
            </Word>
          ));
        })}
      </>
    );
  }
  if (n === 27) {
    const names = split(title, 3),
      rows = split(detail, 8);
    const matrix = [
      [2, 1, 3],
      [4, 3, 2],
      [1, 2, 4],
      [2, 2, 3],
      [3, 1, 4],
      [4, 2, 3],
      [1, 4, 4],
      [3, 2, 1],
    ];
    const colors = ['#e0dfae', '#bcbf77', '#868e4a', '#49501f'];
    return (
      <div
        style={{
          ...box(246, 189, 1428, 657),
          transform: `perspective(2400px) rotateX(${12 - 6 * p}deg) rotateY(${6 - 9 * p}deg) rotateZ(${2 - 4 * p}deg)`,
          color: '#f7edd7',
          fontFamily: serif,
          fontSize: 39,
          background: '#1a1b1b',
          boxShadow: '0 24px 84px #000a',
        }}
      >
        <div style={box(10, 2, 340, 70, { fontSize: 29, lineHeight: '70px', color: '#ddcfb7' })}>
          示意数据
        </div>
        {rows.map((label, r) => (
          <div
            key={r}
            style={box(0, (r + 1) * 73, 360, 73, {
              border: '1px solid #938b76',
              lineHeight: '72px',
              textAlign: 'center',
              fontSize: fit(label, 326, 40),
            })}
          >
            {label}
          </div>
        ))}
        {names.map((name, i) => {
          const t = 0.385 + i * 0.2,
            alpha = ramp(t, t + 0.055) * (i === 2 ? 1 : 1 - ramp(t + 0.19, t + 0.26));
          return (
            <div key={i} style={box(360 + i * 356, 0, 356, 657)}>
              <div
                style={box(0, 0, 356, 73, {
                  border: '1px solid #938b76',
                  lineHeight: '73px',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: fit(name, 335, 45),
                })}
              >
                {name}
              </div>
              {rows.map((_, r) => (
                <div
                  key={r}
                  style={box(0, (r + 1) * 73, 356, 73, {
                    background: colors[matrix[r][i] - 1],
                    border: '1px solid #f1eed533',
                  })}
                />
              ))}
              <div
                style={{
                  ...box(0, 0, 356, 657),
                  border: '5px solid ' + accent,
                  boxSizing: 'border-box',
                  boxShadow: `inset 0 0 34px ${accent}, 0 0 11px ${accent}`,
                  opacity: alpha,
                  zIndex: 2,
                }}
              />
            </div>
          );
        })}
      </div>
    );
  }
  if (n === 28) {
    const words = split(title, 4);
    return (
      <>
        <Media
          slot="B"
          style={{ transform: `scale(${1.08 + p * 0.075})`, transformOrigin: 'right center' }}
        />
        <Wash />
        {words.map((s, i) => (
          <Word
            key={i}
            x={380}
            y={520 + (i - (words.length - 1) / 2) * (words.length > 3 ? 187 : 236)}
            w={437}
            size={69}
            style={{
              color: accent,
              letterSpacing: 5,
              opacity: ramp(0.02 + (i * 0.75) / words.length, 0.14 + (i * 0.75) / words.length),
            }}
          >
            {s}
          </Word>
        ))}
      </>
    );
  }
  if (n === 29) {
    const k = 1 - ease(p);
    return (
      <>
        <div
          style={box(990, 130, 562, 822, {
            overflow: 'hidden',
            transform: `perspective(1900px) rotateY(${-10 * k}deg) rotateZ(${6 + 24 * k}deg) scale(${1 + 0.31 * k})`,
            boxShadow: '-12px 0 0 #423931, -20px 25px 54px #000c',
            background: '#ede5cd',
          })}
        >
          <Media slot="B" style={{ filter: 'grayscale(.8) sepia(.2) brightness(.68)' }} />
          <div
            style={box(0, 0, 562, 822, {
              background:
                'linear-gradient(90deg,#000b,transparent 7%),linear-gradient(#13161b99,transparent 50%,#0007)',
              boxShadow: 'inset 0 0 0 5px #f9eeda33',
            })}
          />
        </div>
        <Word
          x={920}
          y={474}
          w={1280}
          size={77}
          style={{ textShadow: '0 1px 9px black, ' + glow, color: accent, fontFamily: 'Georgia,' + serif }}
        >
          {title}
        </Word>
        <Word
          x={920}
          y={592}
          w={1050}
          size={50}
          style={{ letterSpacing: 7, textShadow: '0 1px 9px black, ' + glow }}
        >
          {detail}
        </Word>
      </>
    );
  }
  if (n === 30) {
    return (
      <>
        <Media slot="B" style={{ filter: 'blur(13px) brightness(.36)', transform: 'scale(1.08)' }} />
        {person(960, 535, 1.07)}
        {[split(title, 3), split(detail, 2)].map((words, j) =>
          words.map((word, i) => {
            const t = (j ? [0.63, 0.73] : [0.01, 0.11, 0.34])[i],
              q = ramp(t, t + 0.058);
            return (
              <Word
                key={j + '-' + i}
                x={j ? 1490 + i * 74 : 350 + (i === 2 ? 146 : 0)}
                y={(j ? 435 : 479) + i * 95 + (1 - q) * 15}
                w={j ? 372 : 379}
                size={88}
                style={{
                  fontFamily: narrow,
                  fontWeight: 900,
                  textAlign: 'left',
                  color: accent,
                  textShadow: '0 2px 10px #0008',
                  opacity: q * (j ? 1 : 1 - 0.8 * ramp(0.73, 0.92)),
                }}
              >
                {word}
              </Word>
            );
          }),
        )}
      </>
    );
  }
  if (n === 31) {
    return (
      <>
        <Media slot="B" style={{ filter: 'blur(24px) brightness(.74)', transform: 'scale(1.22)' }} />
        {mediaB ? (
          <Media slot="B" style={{ objectFit: 'contain' }} />
        ) : (
          <div style={box(404, 0, 1112, 1080, { overflow: 'hidden', boxShadow: '0 0 35px #0006' })}>
            <Media slot="B" />
          </div>
        )}
        <Word
          x={1450}
          y={subtitle ? 758 : 808}
          w={596}
          size={39}
          style={{ color: accent, textAlign: 'right', textShadow: '0 2px 6px #000' }}
        >
          {title}
        </Word>
      </>
    );
  }
  if (n === 32) {
    const baseline = subtitle ? 652 : 741;
    const x = ramp(0.21, 0.43),
      up = ramp(0, 0.295),
      c = ramp(0.43, 0.92),
      val = Number(detail.replace(/[^0-9.]/g, '')) || 0;
    return (
      <>
        <Word
          x={960 + x * 475}
          y={412}
          w={640}
          size={121}
          style={{
            fontFamily: sans,
            fontWeight: 900,
            letterSpacing: -3,
            color: accent,
            opacity: ramp(0.22, 0.3),
          }}
        >
          {title}
        </Word>
        <div style={box(0, 0, 1920, baseline + 3, { overflow: 'hidden' })}>
          {person(942, baseline + 368 - 668 * up, subtitle ? 0.602 : 0.66)}
        </div>
        <div style={box(0, baseline, 1920, 3, { background: accent, boxShadow: '0 0 22px 5px #fff9' })} />
        <Word
          x={960}
          y={baseline + 82}
          w={1120}
          size={subtitle ? 96 : 118}
          style={{
            opacity: ramp(0.425, 0.48),
            fontWeight: 500,
            fontFamily: 'Georgia,' + serif,
            letterSpacing: 4,
          }}
        >
          {'$' + Math.round(c * val).toLocaleString('en-US')}
        </Word>
      </>
    );
  }
  if (n === 33) {
    const pts = [
        [285, 256],
        [528, 540],
        [766, 256],
        [1040, 540],
      ],
      words = split(detail, 4);
    return (
      <>
        <svg style={full}>
          {pts.slice(1).map(([x, y], i) => (
            <Stroke
              key={i}
              a={[pts[i][0] + 31, pts[i][1] + (i === 1 ? -46 : 46)]}
              b={[x - 31, y + (i === 1 ? 46 : -46)]}
              p={ramp(0.09 + i * 0.126, 0.16 + i * 0.126)}
              color={accent}
            />
          ))}
          <Stroke a={[0, 665]} b={[1920, 665]} p={ramp(0.485, 0.606)} color={accent} />
        </svg>
        {person(1510, 530, 1.03, bw)}
        {words.map((s, i) => (
          <Word
            key={i}
            x={pts[i][0]}
            y={pts[i][1]}
            size={61}
            w={i === 3 ? 331 : 238}
            style={{ opacity: ramp(0.01 + i * 0.126, 0.11 + i * 0.126), textShadow: glow, color: accent }}
          >
            ·{s}
          </Word>
        ))}
        <Word
          x={697}
          y={subtitle ? 744 : 790}
          size={subtitle ? 84 : 104}
          w={863}
          style={{ letterSpacing: 24, opacity: ramp(0.55, 0.7) }}
        >
          {title}
        </Word>
      </>
    );
  }
  if (n === 34 || n === 35) {
    const tri = n === 35,
      pts = tri
        ? [
            [526, 268],
            [266, 647],
            [789, 647],
          ]
        : [
            [825, 244],
            [1180, 244],
            [1535, 244],
            [1535, 520],
            [1535, 796],
            [1180, 796],
            [825, 796],
          ];
    const words = tri ? split(title, 3) : split(detail, 7);
    const switchAt = tri ? 0.565 : 0.43;
    const edges = tri
      ? [
          [0, 1],
          [1, 2],
          [2, 0],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
        ];
    return (
      <>
        <Media
          slot="B"
          style={{
            filter: 'brightness(.56)',
            transform:
              p < switchAt ? `scale(${1.035 + p * 0.05})` : `translate(-7%,2%) scale(${1.26 + p * 0.07})`,
          }}
        />
        <Wash w={tri ? 812 : 681} />
        {!tri && (
          <Word x={380} y={285} size={62} w={424} style={{ color: accent, opacity: ramp(0, 0.1) }}>
            {title}
          </Word>
        )}
        <svg style={full}>
          {edges.map(([u, v], i) => {
            const a = pts[u],
              b = pts[v],
              dx = b[0] - a[0],
              dy = b[1] - a[1];
            const pad = tri ? 0.111 : dx ? 0.302 : 0.18;
            const t = tri ? 0.01 + i * 0.023 : 0.107 + i * 0.049;
            return (
              <Stroke
                key={i}
                a={[a[0] + dx * pad, a[1] + dy * pad]}
                b={[b[0] - dx * pad, b[1] - dy * pad]}
                p={ramp(t, t + (tri ? 0.143 : 0.051))}
                color={accent}
                lit={tri}
                width={tri ? 3 : 2}
              />
            );
          })}
        </svg>
        {words.map((s, i) => {
          const t = tri ? (i === 2 ? 0.021 : -0.16) : 0.071 + i * 0.052;
          return (
            <Word
              key={i}
              x={pts[i][0]}
              y={pts[i][1]}
              size={tri ? 55 : 52}
              w={tri ? 213 : 203}
              style={{
                color: accent,
                textShadow: tri ? glow : '0 0 9px #000, 0 1px 4px #000',
                opacity: ramp(t, t + (tri ? 0.131 : 0.052)),
              }}
            >
              {s}
            </Word>
          );
        })}
      </>
    );
  }
  if (n === 36) {
    const q = ramp(0.53, 0.555),
      zoom = ramp(0.55, 0.945);
    const rows = [title, ...split(detail, 6)];
    return (
      <div
        style={{
          ...full,
          background: '#fdfefd',
          color: '#16212e',
          fontFamily: sans,
          fontWeight: 600,
          transformOrigin: '36% 38%',
          transform: `translate(${3 * zoom}px,${117 * zoom}px) scale(${1 + 0.14 * zoom})`,
        }}
      >
        <div style={box(221, 128, 1410, 60, { fontSize: 35, color: '#607081' })}>
          评测记录　 /　 演示数据
        </div>
        <div
          style={box(243, 223, 1432, 49, {
            display: 'grid',
            gridTemplateColumns: '164px 523px 302px auto',
            fontSize: 32,
            color: '#697483',
          })}
        >
          <span>排名</span>
          <span>项目</span>
          <span>评分</span>
          <span>样本量</span>
        </div>
        {rows.map((s, i) => (
          <div
            key={i}
            style={box(182, 302 + i * 106, 1556, 106, {
              boxSizing: 'border-box',
              borderTop: '2px solid #e4e8ef',
              background: 'white',
              padding: '0 61px',
              display: 'grid',
              alignItems: 'center',
              gridTemplateColumns: '164px 523px 302px auto',
              fontSize: 40,
              zIndex: i === 0 ? 2 : 0,
            })}
          >
            <span>{i + 1}</span>
            <span style={{ fontSize: fit(s, 413, 42) }}>
              <span
                style={{
                  display: 'inline-block',
                  width: 31,
                  height: 31,
                  background: i === 0 ? '#e7b326' : '#6c8bb4',
                  transform: 'rotate(45deg)',
                  marginRight: 32,
                }}
              />
              {s}
            </span>
            <span
              style={{
                padding: '4px 13px',
                justifySelf: 'start',
                borderRadius: 12,
                background: accent,
                color: 'white',
              }}
            >
              {(9.8 - i * 0.63).toFixed(1)}
            </span>
            <span>{(527918 - 53124 * i).toLocaleString('en-US')}</span>
          </div>
        ))}
        <div style={{ ...full, background: '#111318', opacity: q * 0.58, zIndex: 1 }} />
      </div>
    );
  }
  return null;
}
