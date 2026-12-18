import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
import '@fontsource/noto-serif-sc/chinese-simplified-700.css';
import '@fontsource/noto-serif-sc/latin-700.css';
import '@fontsource/noto-sans-sc/chinese-simplified-400.css';
import '@fontsource/noto-sans-sc/latin-400.css';

export const defaults = {
  keyword: '离破产只剩30天',
  prefix: '“你知道‘',
  suffix: '’这句话吧',
  translation: 'Do you know the saying ‘there are only 30 days left until bankruptcy’',
  above: '每次回想起创业初期，他一直处于焦虑状态，担心明天会发生什么。',
  below: '改变。那种脆弱感、不确定感，不会随着时间完全消失。',
  accent: '#42ef13',
  strip: '#151416',
  seconds: 152 / 30,
  punch: 1.63,
  safe: false,
  overlay: false,
  texture: true,
};

const curve = (n, xs, ys) => interpolate(n, xs, ys, {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
const serif = size => '700 ' + size + 'px "Noto Serif SC", serif';
const sans = size => '400 ' + size + 'px "Noto Sans SC", sans-serif';

function draw(page, canvas, p, t) {
  const w = page.width, h = page.height;
  const ctx = page.getContext('2d');
  const out = canvas.getContext('2d');
  const portrait = w < h;
  const unit = w / 1280;
  const zoom = t < 119
    ? curve(t,[0,8,16,23,33,43,53,63,73,93,118],
        [1.48,1.4,1.30,1.22,1.146,1.097,1.06,1.029,1.012,1,1])
    : p.punch * curve(t,[119,134,152],[1,1.012,1.018]);
  const focus = p.safe || portrait;
  const centerX = w * (portrait ? .45 : .5);
  const centerY = h * (portrait ? .41 : .5);
  const area = portrait ? 880 : 1050;
  const main = Array.from(p.keyword);
  // Lock positions to measured glyph advances while the characters appear.
  const widths = (font, chars) => {
    ctx.font = font;
    return chars.map(ch => ctx.measureText(ch).width);
  };
  const advances = widths(serif(66),main);
  const keyWidth = advances.reduce((a,b) => a+b,0);
  const before = widths(serif(44),[p.prefix])[0];
  const after = widths(serif(44),[p.suffix])[0];
  const bar = before + keyWidth + after + 48;
  const left = -bar/2;
  const start = left + before + 24;
  const reach = Math.max(1,16-start,start+keyWidth-16);
  const size = Math.min(1,915/bar,area/(2*reach*zoom));
  const safeSize = Math.min(1,area/bar/Math.max(1.48,p.punch*1.018));
  const scale = unit * zoom * (focus ? safeSize : size);
  ctx.save();
  ctx.clearRect(0,0,w,h);
  if (!p.overlay) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0,0,w,h);
  }
  ctx.translate(centerX + (focus ? 0 : -16*scale),centerY-9*scale);
  ctx.scale(scale,scale);
  ctx.textBaseline = 'alphabetic';
  const wipe = curve(t,[15,16,18,21,24,27,31,36,41],[0,.12,.35,.56,.71,.82,.91,.976,1]);
  if (!p.overlay) {
    ctx.fillStyle = '#59575a';
    ctx.font = sans(59);
    ctx.fillText(p.above, left-300,-215);
    ctx.fillText(p.below, left,146);
    ctx.fillText(p.above,left-305,393);
    if (portrait) {
      for (const y of [-925,-690,635,870,1105]) ctx.fillText(p.below,left-147,y);
    }
    ctx.fillText(p.below,left-85,-432);
    ctx.fillText('我已经习惯了这种生活。',left+bar+35,23);
    // Keep the printed line visible ahead of the wipe.
    ctx.save();
    ctx.beginPath();
    ctx.rect(left + bar*wipe,-40,bar*(1-wipe),80);
    ctx.clip();
    const line = p.prefix + p.keyword + p.suffix;
    ctx.scale((bar-36)/Math.max(1,ctx.measureText(line).width),1);
    ctx.textAlign = 'center';
    ctx.fillText(line,0,23);
    ctx.restore();
  }
  const strip = (y,height,width,reveal,paint) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(left,y,width*reveal,height);
    ctx.clip();
    ctx.fillStyle = p.strip;
    ctx.fillRect(left,y,width,height);
    paint();
    ctx.restore();
  };
  if (wipe>0) {
    strip(-36,73,bar,wipe,()=>{
      ctx.font = serif(44);
      ctx.fillStyle = '#fffaf4';
      ctx.globalAlpha = curve(t,[18,27,36],[0,.45,1]);
      ctx.fillText(p.prefix,left+24,24);
      ctx.fillText(p.suffix,start+keyWidth,24);
      ctx.font = serif(66);
      ctx.fillStyle = p.accent;
      let x = start;
      main.forEach((glyph,i)=>{
        const delay = [3,0,4,9,2,1,5,7][i%8];
        ctx.globalAlpha = curve(t-delay,[18,23,30],[0,.4,1]);
        ctx.fillText(glyph,x,24);
        x += advances[i];
      });
    });
    if (p.translation.trim()) {
      ctx.font = sans(21);
      const len = Math.min(bar,ctx.measureText(p.translation).width+36);
      strip(48,32,len,Math.min(1,bar*wipe*.98/len),()=>{
        ctx.fillStyle = 'white';
        ctx.globalAlpha = curve(t,[19,32],[0,1]);
        ctx.fillText(p.translation,left+18,71,len-36);
      });
    }
  }
  ctx.restore();

  out.clearRect(0,0,w,h);
  out.drawImage(page,0,0);
  if (!p.texture) return;
  // Blend defocus towards the edges, leaving the center of the quote sharp.
  const lens = document.createElement('canvas');
  lens.width=w; lens.height=h;
  const lc = lens.getContext('2d');
  lc.filter = 'blur('+ 3.6*unit +'px)';
  lc.drawImage(page,0,0);
  lc.filter = 'none';
  lc.globalCompositeOperation='destination-in';
  const radius = Math.max(w*.58,h*.42);
  const mask = lc.createRadialGradient(centerX,centerY,0,centerX,centerY,radius);
  mask.addColorStop(.2,'transparent');
  mask.addColorStop(.48,'#0003');
  mask.addColorStop(.69,'#000');
  lc.fillStyle=mask;
  lc.fillRect(0,0,w,h);
  out.drawImage(lens,0,0);
  // Opposite color fringes on the edges of the printed page.
  if (!p.overlay) {
    for (const [color,offset] of [['#00aaff',-6],['#ff7800',6]]) {
      lc.globalCompositeOperation='copy';
      lc.fillStyle=color;
      lc.fillRect(0,0,w,h);
      lc.globalCompositeOperation='screen';
      lc.drawImage(page,0,0);
      lc.globalCompositeOperation='destination-in';
      lc.fillStyle=mask;
      lc.fillRect(0,0,w,h);
      out.save();
      out.globalCompositeOperation='multiply';
      out.globalAlpha=.34;
      out.drawImage(lens,offset*unit,0);
      out.restore();
    }
    out.save();
    out.translate(centerX,centerY);
    out.scale(w/1280,h/720);
    const shade=out.createRadialGradient(0,0,85,0,0,756);
    shade.addColorStop(0,'rgba(20,18,19,0)');
    shade.addColorStop(.46,'rgba(20,18,19,.19)');
    shade.addColorStop(.8,'rgba(20,18,19,.69)');
    shade.addColorStop(1,'rgba(13,12,12,.98)');
    out.fillStyle=shade;
    out.fillRect(-1280,-720,2560,1440);
    out.restore();
    out.save();
    out.globalAlpha=curve(t,[0,118,119],[.042,.05,.006]);
    out.fillStyle='#000';
    for(let y=0;y<h;y+=5*unit) out.fillRect(0,y,w,1.4*unit);
    out.restore();
  }
}

export function GreenQuote(props) {
  const p = {...defaults,...props};
  const frame = useCurrentFrame();
  const {width,height,fps} = useVideoConfig();
  const canvas = useRef(null);
  const {delayRender,continueRender,cancelRender} = useDelayRender();
  useLayoutEffect(()=>{
    const handle = delayRender('Loading local quote fonts');
    let active=true;
    Promise.all([document.fonts.load(serif(66),'离破产30'),document.fonts.load(sans(59),'焦虑ABC')])
      .then(()=>{
        if (!active) return;
        const page = document.createElement('canvas');
        page.width=width; page.height=height;
        draw(page,canvas.current,p,frame/fps/p.seconds*152);
        active=false;
        continueRender(handle);
      }).catch(error=>{if(active) cancelRender(error);});
    return ()=>{if(active) continueRender(handle);active=false;};
  },[frame,width,height,fps,props]);
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <canvas width={width} height={height} ref={canvas}/>
  </AbsoluteFill>;
}
