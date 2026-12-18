import React from 'react';

// Original high-contrast display lettering. The cap line, x-height, baseline and
// descender sit at 0, 92, 400, 510. Each glyph has its own advance.
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
const stroke=box(0,0,34,400);
const small=box(0,94,34,306);
const bowl=(y,h,w=92)=>`M0 ${y+49} Q0 ${y} ${w/2} ${y}T${w} ${y+49}v${h-98}q0 49 -${w/2} 49T0 ${y+h-49}Z
M34 ${y+26}q0 -18 ${w/2-34} -18t${w/2-34} 18v${h-52}q0 18 -${w/2-34} 18T34 ${y+h-26}Z`;
const arch='M34 148Q36 92 64 92Q92 92 92 134V400H58V133Q58 111 51 111Q34 111 34 181Z';
const shoulder='M34 131Q36 92 62 92Q92 92 92 136V357Q92 403 62 403Q40 403 34 372V358Q38 390 49 390Q58 390 58 365V130Q58 105 49 105Q38 105 34 148Z';
const round=bowl(92,311);
const capBowl=bowl(-2,404,104);
const capLoop='M34 0H55Q102 0 102 51V139Q102 192 55 192H34V184H48Q68 184 68 156V35Q68 8 48 8H33Z';
const angled='M0 94H34L62 303L86 94H96L58 400H42Z';
const capV='M0 0H36L69 299L100 0H110L63 400H46Z';
const glyphs={
  ' ':[44,''],i:[34,small+box(0,6,34,50)],l:[34,stroke],o:[92,round],
  n:[92,small+arch],h:[92,stroke+arch],m:[150,small+arch],
  b:[92,stroke+shoulder],p:[92,box(0,94,34,416)+shoulder],
  d:[92,stroke+shoulder,'translate(92 0) scale(-1 1)'],
  q:[92,box(0,94,34,416)+shoulder,'translate(92 0) scale(-1 1)'],
  u:[92,small+arch,'translate(92 494) rotate(180)'],
  a:[92,'M0 208V139Q0 92 46 92T92 139V400H60L58 370Q51 403 28 403Q0 403 0 365V274C0 233 58 231 58 197V120Q58 100 46 100T34 120V202Z M58 216C50 229 34 232 34 263V366Q34 387 43 387Q58 387 58 343Z'],
  c:[92,'M92 207H58V122Q58 100 46 100T34 122V373Q34 395 46 395T58 373V291H92V354Q92 403 46 403T0 354V141Q0 92 46 92T92 141Z'],
  e:[92,'M92 249H34V373Q34 395 46 395T58 373V291H92V354Q92 403 46 403T0 354V141Q0 92 46 92T92 141ZM34 241H58V122Q58 100 46 100T34 122Z'],
  f:[66,'M10 400V103H0V94H10V46Q10 0 49 0H66V9H56Q44 9 44 35V94H65V103H44V400Z'],
  g:[92,'M0 135Q0 92 29 92Q54 92 58 123V94H92V463Q92 510 47 510T2 463V425H35V482Q35 502 47 502T58 482V367Q52 402 29 402Q0 402 0 359ZM34 128V366Q34 390 43 390Q58 390 58 336V158Q58 106 43 106Q34 106 34 128Z'],
  j:[44,box(10,6,34,50)+'M10 94H44V460Q44 510 7 510H-15V501H-5Q10 501 10 479Z'],
  k:[99,stroke+'M33 234L82 94H93L56 201L100 400H64L33 244Z'],
  r:[78,small+'M32 147Q38 92 59 92Q79 92 79 121V198H49V126Q49 112 45 116Q34 127 34 189Z'],
  s:[92,'M92 203L58 197V120Q58 100 46 100T34 120V180C34 234 92 249 92 304V356Q92 403 46 403T0 356V287L34 293V375Q34 395 46 395T58 375V315C58 257 0 250 0 180V139Q0 92 46 92T92 139Z'],
  t:[64,'M10 42L44 29V94H64V103H44V370Q44 392 56 392H64V400H44Q10 400 10 360V103H0V94H10Z'],
  v:[96,angled],w:[157,angled],x:[100,'M0 94H35L99 400H64ZM87 94H97L12 400H2Z'],
  y:[96,'M0 94H35L64 288L86 94H96L48 457Q42 510 11 510H-8V477H24Q37 477 39 455L47 396Z'],
  z:[90,'M0 94H88V104L35 391H88V400H0V391L53 103H0Z'],
  A:[110,'M0 400L47 0H65L110 400H74L63 292H23L10 400ZM24 283H62L44 113Z'],
  B:[105,stroke+capLoop+'M34 192H54Q105 184 105 242V343Q105 400 53 400H34V392H48Q71 392 71 363V222Q71 200 48 200H34Z'],
  C:[104,'M104 150H70V33Q70 6 52 6T34 33V367Q34 394 52 394T70 367V258H104V348Q104 402 52 402T0 348V52Q0 -2 52 -2T104 52Z'],
  D:[105,stroke+'M33 0H49Q105 0 105 68V332Q105 400 49 400H34V392H46Q71 392 71 358V42Q71 8 46 8H33Z'],
  E:[92,stroke+box(34,0,58,9)+box(34,190,44,9)+box(34,391,58,9)],
  F:[92,stroke+box(34,0,58,9)+box(34,190,44,9)],
  H:[104,stroke+box(70,0,34,400)+box(34,191,36,9)],
  I:[34,stroke],J:[90,'M56 0H90V347Q90 402 45 402T0 347V279H30V371Q30 394 43 394T56 371Z'],
  K:[112,stroke+'M33 219L98 0H109L62 158L111 400H75L33 226Z'],
  L:[90,stroke+box(34,391,56,9)],
  M:[152,box(0,0,10,400)+box(118,0,34,400)+'M10 0H35L79 299L118 0H119V70L76 400H61Z'],
  N:[109,box(0,0,10,400)+box(99,0,10,400)+'M10 0H33L99 290V400H86L10 69Z'],
  O:[104,capBowl],P:[102,stroke+capLoop],Q:[104,capBowl],
  R:[106,stroke+capLoop+'M34 192H53Q102 184 102 234V351Q102 382 108 400H72Q68 386 68 351V226Q68 200 48 200H34Z'],
  T:[110,box(0,0,110,9)+box(38,9,34,391)],
  U:[103,'M0 0H34V363Q34 390 58 390Q93 390 93 338V0H103V340Q103 402 53 402Q0 402 0 344Z'],
  V:[110,capV],W:[185,capV],
  X:[110,'M0 0H36L110 400H74ZM99 0H110L11 400H0Z'],
  Y:[115,'M0 0H36L74 214L105 0H115L77 247V400H43V247Z'],
  Z:[100,'M0 0H100V12L36 391H100V400H0V390L64 9H0Z'],
  '0':[104,capBowl],'1':[48,box(14,0,34,400)+'M0 30L14 0V17L0 46Z'],
  '.':[34,box(0,350,34,50)],'-':[67,box(0,233,67,12)],'!':[34,box(0,0,34,305)+box(0,350,34,50)],
  ':':[34,box(0,100,34,50)+box(0,350,34,50)],
};
glyphs.G=[104,glyphs.C[1]+box(49,250,55,8)];
glyphs.S=[104,glyphs.s[1],'scale(1.13 1.3) translate(0 -92)'];

export function TitleLetters({text,spacing}) {
  let x=0;
  const letters=Array.from(text.trim()).map((char,i)=>{
    const [width,path,transform]=glyphs[char]??[/[0-9]/.test(char)?106:146,null];
    const left=x;
    x+=width+spacing;
    return <g key={i} transform={'translate('+left+' 0)'}>
      {path===null ? <text y={400} textLength={width} lengthAdjust="spacingAndGlyphs"
        fontFamily="Georgia,serif" fontWeight={700} fontSize={540}>{char}</text>
        : <path d={path} fillRule="evenodd" transform={transform}/>}
      {char==='m'&&<path d={arch} transform="translate(58 0)"/>}
      {char==='w'&&<path d={angled} transform="translate(61 0)"/>}
      {char==='W'&&<path d={capV} transform="translate(75 0)"/>}
      {char==='Q'&&<path d="M45 364H66L118 443H86Z"/>}
    </g>;
  });
  return <svg width="100%" height="100%" viewBox={'0 0 '+Math.max(1,x-spacing)+' 510'}
    preserveAspectRatio="none" fill="currentColor" style={{display:'block',overflow:'visible'}} role="img" aria-label={text}>
    {letters}
  </svg>;
}
