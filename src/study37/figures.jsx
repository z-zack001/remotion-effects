import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Media,Text,Film,ease,range,serif} from './shared';

const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const ramp=(v,a,b)=>ease(range(v,a,b));
const blend=(from,to,x)=>from+(to-from)*x;
const label=(p,i,defaultText)=>p.labels?.[i]??defaultText;
const glow='0 0 15px #fff9,0 0 46px #fff6';
const Ink=({p,light=.17})=><AbsoluteFill style={{background:'#030407'}}>
  <Media src={p.mediaA} style={{opacity:light,filter:'grayscale(1) contrast(1.3)'}}/>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at center,transparent 16%,#0009 90%)'}}/>
  <Film/>
</AbsoluteFill>;

const Half=({p})=><AbsoluteFill style={{background:'linear-gradient(90deg,#060607 50%,#fbfaf7 50%)'}}>
  <Media src={p.mediaA} style={{opacity:.045,filter:'grayscale(1)'}}/>
  <Film/>
</AbsoluteFill>;

// A single source of text, clipped on the canvas midline into opposite inks.
function Invert({children,...props}){
  return ['#fff','#100f0f'].map((color,i)=><AbsoluteFill key={color} style={{clipPath:i?'inset(0 0 0 50%)':'inset(0 50% 0 0)'}}>
    <Text {...props} color={color}>{children}</Text>
  </AbsoluteFill>);
}

function Portrait({src,h=900,y=110,x=960,a=1,fx='',width=.78}){
  const w=h*width;
  return <div style={{position:'absolute',left:x-w/2,top:y,width:w,height:h,opacity:a,filter:fx||undefined}}>
    <Media src={src} fit="contain" style={{objectPosition:'center top'}}/>
  </div>;
}

// D15 — a lateral document layout, then a hard cut to a centered portrait.
function D15({p,t}){
  const f=t*53;
  if(f<18) return <AbsoluteFill style={{background:'#191719'}}>
    <Media src={p.mediaA} style={{opacity:.77,filter:'saturate(.68)',transform:'scale('+(1.04+.025*p.strength*t)+')'}}/>
    <AbsoluteFill style={{background:'linear-gradient(90deg,#0001,#10070360)'}}/>
    <Portrait src={p.mediaB||p.foreground} h={2480} y={95} x={464} fx="sepia(.55) contrast(1.15)"/>
    {['忠孝','等级秩序','集体主义'].map((txt,i)=><Text key={i} x={1320} y={222+228*i} size={139} max={800} style={{textShadow:'0 3px 20px #000'}}>{label(p,i,txt)}</Text>)}
    <Film/>
  </AbsoluteFill>;
  const reveal=ramp(f,18,44);
  const left=Array.from(p.subtitle);
  const parts=Array.from(p.title);
  const n=Math.ceil(parts.length/2);
  return <AbsoluteFill>
    <Half p={p}/>
    <AbsoluteFill style={{opacity:ramp(f,42,53)}}>
      {[left.slice(0,Math.ceil(left.length/2)),left.slice(Math.ceil(left.length/2))].map((l,i)=><Text key={i} x={487} y={285+290*i} size={264} max={617}>{l.join('')}</Text>)}
    </AbsoluteFill>
    <AbsoluteFill style={{opacity:reveal}}>
      {[parts.slice(0,n),parts.slice(n)].map((l,i)=><Text key={i} x={1433} y={285+290*i} size={264} max={617} color="#100f0e">{l.join('')}</Text>)}
    </AbsoluteFill>
    <Portrait src={p.foreground} h={2950+45*reveal*p.strength} y={92} fx="grayscale(.52) sepia(.18) contrast(1.05) drop-shadow(1px 0px 7px #15141455)"/>
  </AbsoluteFill>;
}

// D24 — title loses luminance before the student changes scale.
function D24({p,t}){
  const f=t*57;
  const show=ramp(f,8,17), grow=ramp(f,37,45);
  const h=460+(grow*247-(1-show)*35)*p.strength;
  return <AbsoluteFill>
    <Ink p={p} light={.075}/>
    <AbsoluteFill style={{opacity:1-ramp(f,7,24)}}>
      <Text y={543} size={194} style={{textShadow:glow}}>{p.title}</Text>
    </AbsoluteFill>
    {p.mediaB?<React.Fragment>
      <Portrait src={p.foreground} y={568-h/2} h={h} a={show*(1-grow)}/>
      <Portrait src={p.mediaB} y={568-h/2} h={h} a={grow}/>
    </React.Fragment>:<Portrait src={p.foreground} y={568-h/2} h={h} a={show} fx={'saturate('+(1-.53*grow)+')'}/>}
  </AbsoluteFill>;
}

// D25 — the foreground must remain above all text layers, including its bloom.
function D25({p,t}){
  const f=t*57, show=ramp(f,20,50), swap=ramp(f,5,12);
  const glyphs=Array.from(p.title);
  const stride=Math.min(396,1508/Math.max(1,glyphs.length));
  const size=Math.min(375,stride*.96);
  return <AbsoluteFill>
    <Ink p={p} light={.065}/>
    {glyphs.map((ch,i)=>{
      const v=ramp(f,19+(i%2)*2,46+(i%2)*3);
      const travel=(1-v)*(230+60*(i%2))*p.strength;
      return <Text key={i} x={960+(i-(glyphs.length-1)/2)*stride} y={580+travel} size={size} max={stride}
        style={{opacity:v,textShadow:'0 0 '+(2+show*17)+'px #ffffff98'}}>{ch}</Text>;
    })}
    {p.mediaB&&<Portrait src={p.mediaB} h={1160} y={103} a={1-swap}/>}
    <Portrait src={p.foreground} y={90} h={1250+110*swap} a={p.mediaB?swap:1} fx="contrast(1.05) drop-shadow(0 0 8px #fff2)"/>
  </AbsoluteFill>;
}

// A dry-brush silhouette, revealed in local stroke space. The taper and the
// individual bristles stay fixed in the brush instead of flickering each frame.
function Strike({progress,flip,strength}){
  const id='brush'+React.useId().replace(/[^a-z0-9]/gi,'');
  return <g transform={'translate('+(flip?1144:790)+' 462) scale('+(flip?-1:1)+' 1) rotate(43) scale(1 '+(.55+.45*strength)+')'}>
    <defs><clipPath id={id}><rect x={-14} y={-44} width={555*progress} height="90"/></clipPath></defs>
    <g clipPath={'url(#'+id+')'} fill="#060505">
      <path d="M-6 -14 L13 -29 20 -24 31 -31 59 -26 184 -20 237 -19 386 -10 514 0 472 5 512 8 405 11 379 15 211 20 60 28 12 26 16 19 5 20 9 10 -5 8Z"/>
      {seq(32,i=>{
        const l=3+i*17%36, v=i*1.95-30;
        const e=420+(i*61)%110;
        return <path key={i} d={'M'+l+' '+v+' Q188 '+(v*.85+Math.sin(i)*8)+' '+e+' '+(v*.22)+' L'+(e-82)+' '+(v*.4)+'Z'} stroke="#050504" strokeWidth={1+i%3*.5} opacity={.45+(i%4)*.17}/>;
      })}
    </g>
  </g>;
}

function Binary({p,arrival=1,cross=false,f=0}){
  const names=['第一','精英','失败','废物'];
  const mid=arrival*arrival;
  return <AbsoluteFill>
    <Half p={p}/>
    <Invert size={90} max={900} y={166}>{cross?p.subtitle:p.title}</Invert>
    {names.map((s,i)=><Text key={i} x={i<2?450:1464} y={463+(i%2)*252} max={514} size={164} color={i<2?'#fff':'#080708'}
      style={{opacity:cross?1:ramp(arrival,[0,.47,.23,.77][i],[.18,.66,.46,1][i])}}>{label(p,i,s)}</Text>)}
    <Portrait src={p.foreground} y={cross?235:331-95*mid} h={cross?1820:1280+470*mid}
      fx={'drop-shadow(0 0 8px #dfcdbd) grayscale('+(cross?.23:.07)+')'}/>
    {cross&&<React.Fragment>
      <Invert size={158} max={377} y={607}>{p.title}</Invert>
      <svg viewBox="0 0 1920 1080" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
        <Strike progress={ramp(f,24,37)} strength={p.strength}/>
        <Strike progress={ramp(f,36,48)} flip strength={p.strength}/>
      </svg>
    </React.Fragment>}
  </AbsoluteFill>;
}
function D27({p,t}){return <Binary p={p} f={t*68} cross/>;}

// Tower coordinates are measured in a 1920 × 1080 world. Move the SVG viewport
// instead of magnifying a raster, so even the six-frame dive stays sharp.
const silhouettes=[
  [125,190,1.08,-20],[548,235,.88,24],[950,110,.6,-38],[228,585,1.13,12],
  [660,662,.68,-18],[789,475,.47,14],[1650,436,1.21,-64],[1755,203,.62,11],
  [508,712,.86,14],[1160,785,1.04,-23],[1115,907,.89,-13],[407,314,.69,37],
];

function Tower({p,t,z,pan,sign,exit=0}){
  const id='city'+React.useId().replace(/[^a-z0-9]/gi,'');
  const ref=k=>'url(#'+id+k+')';
  const use=k=>'#'+id+k;
  const x=blend(1116,967,pan), y=blend(568,545,pan);
  const view=[1116-x/z,568-y/z,1920/z,1080/z].join(' ');
  return <AbsoluteFill>
    <Ink p={p} light={.12}/>
    <svg width="1920" height="1080" viewBox={view} style={{position:'absolute',inset:0}} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id+'foil'}>
          <stop stopColor="#5e4722"/><stop offset=".08" stopColor="#f7e0a6"/><stop offset=".35" stopColor="#c89a54"/>
          <stop offset=".49" stopColor="#f1be4d"/><stop offset=".75" stopColor="#b78528"/><stop offset="1" stopColor="#d0a052"/>
        </linearGradient>
        <linearGradient id={id+'paper'}>
          <stop stopColor="#d8d0b9"/><stop offset=".2" stopColor="#fff8e8"/><stop offset=".5" stopColor="#f5c974"/><stop offset=".9" stopColor="#f2cb74"/><stop offset="1" stopColor="#aaa479"/>
        </linearGradient>
        <linearGradient id={id+'gate'}>
          <stop stopColor="#4d4a4a"/><stop offset=".18" stopColor="#a5a29c"/><stop offset=".31" stopColor="#ffedb0"/>
          <stop offset=".55" stopColor="#fffef4"/><stop offset="1" stopColor="#fffef6"/>
        </linearGradient>
        <linearGradient id={id+'edge'}>
          <stop stopColor="#fff6b4"/><stop offset=".5" stopColor="#866322"/><stop offset=".98" stopColor="#ebdab9"/>
        </linearGradient>
        <g id={id+'person'} fill="currentColor">
          <circle cy="-16" r="3.1"/>
          <path d="M-2 -13L0 -14 4 -12 5 -4 4 0 3 -1 3 -7 2 -4 3 1 2 10 4 12 1 12 -1 2 -2 12 -5 12 -4 10 -3 0 -4 -3 -4 -1 -6 -1 -5 -9Z"/>
        </g>
        <g id={id+'note'}>
          <path d="M842 684L1382 701 1661 589 1661 645 1382 757 842 739Z" fill={ref('foil')}/>
          <path d="M1382 701L1661 589V645L1382 757Z" fill={ref('edge')}/>
          {seq(14,i=><path key={i} d={'M842 '+(687+i*3.74)+' l540 17 279 -112'} fill="none" stroke={i%2?'#fff9ca':'#593e0e'} strokeWidth=".87" opacity=".51"/>)}
          <g transform="matrix(1 .0315 -.934 .376 1121 572)">
            <rect width="540" height="298" fill={ref('paper')}/>
            <rect x="13" y="12" width="513" height="276" fill="none" stroke="#90794d" strokeWidth="3"/>
            <path d="M167 6H210V296H167Z" fill="#f9f6e8" opacity=".85"/>
            <circle cx="402" cy="161" r="57" fill="#c59743" stroke="#ae8434" strokeWidth="4"/>
            {seq(12,i=><ellipse key={i} cx="402" cy="161" rx="72" ry="37" stroke="#635337" fill="none" strokeWidth="1.5" opacity=".73" transform={'rotate('+15*i+' 402 161)'}/>)}
            <text x="330" y="69" fontSize="48" fontWeight="bold" fill="#493c28">50000</text>
            <text x="33" y="259" fontSize="56" fontWeight="bold" fill="#555342">50000</text>
            <path d="M284 36V219M294 36V219M304 36V219M314 36V219" stroke="#ffffff" strokeWidth="4" opacity=".55"/>
          </g>
        </g>
      </defs>
      {z<25&&<g>
        {seq(8,i=><use key={i} href={use('note')} y={(7-i)*86} x={((7-i)%3)*-4}/>)}
        <path d="M765 636L1065 545 1649 541 1388 653Z" fill="#fcfbfa"/>
        {seq(11,i=><path key={i} d={'M'+(494+48*i)+' '+(1070-Math.pow(i/10,.67)*430)+'v565h10v-565Z'} fill="#a9a49d"/>)}
        <path d="M400 1190 Q457 962 619 892 C860 829 710 760 1025 638" stroke="#f8f8f7" strokeWidth="46" fill="none"/>
        {seq(17,i=>{
          const a=((i+t*.8)%17)/17;
          const xx=448+541*a+36*Math.sin(a*5.23);
          const yy=1065-429*a-42*Math.sin(a*4.2);
          return <use key={i} href={use('person')} color={i%2?'#28292b':'#464644'} transform={'translate('+xx+' '+yy+') scale('+(3.4-1.73*a)+')'}/>;
        })}
      </g>}
      <path d="M944 -275H1376V615L944 603Z" fill="#b4b4b4"/>
      <path d="M1376 -275H1518V560L1376 615Z" fill="#383838"/>
      {z<1.45&&<g opacity={1-ramp(z,1.04,1.36)}>
        <text x="1161" y="245" textAnchor="middle" fontFamily={serif} fontSize={Math.min(161,366/Math.max(1,Array.from(sign).length))} fontWeight="900" fill="#fff" style={{textShadow:'0 0 16px #fff'}}>{sign}</text>
      </g>}
      <rect x="1095" y="538" width="43" height="66" fill={ref('gate')}/>
      <path d="M1095 604L1138 604 1132 610H1095Z" fill={ref('edge')}/>
      <use href={use('person')} color="#333332" transform={'translate('+(1124+exit*13)+' 578) scale('+(1.1-.12*exit)+')'} opacity={1-exit}/>
      {z<25&&silhouettes.map(([xx,yy,s,rot],i)=><g key={i} transform={'translate('+xx+' '+(yy+t*57*(.75+i%3))+') rotate('+(rot+t*23)+') scale('+(s*3.65)+')'} color="#fff">
        <use href={use('person')} stroke="white" strokeWidth="2.6" strokeLinejoin="round"/>
      </g>)}
    </svg>
  </AbsoluteFill>;
}

function D26({p,t}){
  const push=ramp(t,.115,.62);
  const z=1+push*1.64*Math.max(.5,Math.min(p.strength,1.6));
  return <Tower p={p} t={t} z={z} pan={push} sign={p.title} exit={ramp(t,.74,.84)}/>;
}
function D33({p,t}){
  const f=t*56;
  const approach=ramp(f,3,20);
  const rush=range(f,18,31);
  const z=(1+1.64*approach)*Math.exp(rush*rush*4.12*Math.min(1.14,.9+.1*p.strength));
  const flare=ramp(f,24,30)*(1-ramp(f,32,39));
  return <AbsoluteFill>
    {f<30?<Tower p={p} t={t} z={z} pan={approach} sign={p.subtitle}/>:<Binary p={p} arrival={range(f,30,56)}/>}
    {flare>0&&<AbsoluteFill style={{opacity:flare,background:'radial-gradient(ellipse at 51% 56%, #fffef8 5%,#fffef5 52%,#fcf8bb 110%)'}}/>}
  </AbsoluteFill>;
}

function Seal({p,t}){
  return <AbsoluteFill>
    <Half p={p}/>
    {['儒家文化','集体主义','等级观念','赢家通吃','资本主义'].map((s,i)=>{
      const w=[114,83,70,80,110][i];
      const chars=Array.from(label(p,i,s));
      const h=Math.min(w*1.12,600/Math.max(1,chars.length));
      return <React.Fragment key={i}>{chars.map((c,j)=><Text key={j} x={[230,425,587,1455,1665][i]} y={[418,512,654,510,573][i]+h*(j-(chars.length-1)/2)} size={h*.92} max={w} color={i<3?'#fff':'#080707'}>{c}</Text>)}</React.Fragment>;
    })}
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      <g transform={'translate(960 540) rotate('+(8*(1-ramp(t,0,.1)))+')'}>
        <circle r="171" fill="#1e4da8"/>
        <path d="M-171 0A171 171 0 1 1 171 0 A85.5 85.5 0 0 0 0 0 A85.5 85.5 0 0 1 -171 0Z" fill="#bb183c" transform="rotate(32)"/>
        {[-31,31,149,211].map((a,i)=><g key={a} transform={'rotate('+a+')'} fill={i<2?'#101010':'#282828'}>
          {seq(3,j=><path key={j} d={'M'+(226+j*37)+' -74v148'} stroke="currentColor" color={i<2?'#101010':'#282828'} strokeWidth="24" strokeDasharray={(i+j)%2===0?'66 16':'148'}/>)}
        </g>)}
      </g>
    </svg>
  </AbsoluteFill>;
}

function D09({p,t}){
  const f=t*57;
  if(f<16) return <Seal p={p} t={t}/>;
  if(f<46){
    const v=range(f,35,46)**2;
    return <AbsoluteFill>
      <Tower p={p} t={range(f,16,46)} z={1+v*1.54*p.strength} pan={v} sign={p.subtitle}/>
      <AbsoluteFill style={{opacity:1-ramp(f,16,20),background:'linear-gradient(180deg,#fff6,#fff9,transparent 75%,#fff9)'}}/>
    </AbsoluteFill>;
  }
  const s=range(f,46,57);
  return <AbsoluteFill>
    <Ink p={{...p,mediaA:p.mediaB||p.mediaA}} light={.28}/>
    <Text size={368+(110*s-20)*p.strength} style={{textShadow:'-6px 2px 3px #4783ce, 6px 1px 4px #ee9638'}}>{p.title}</Text>
  </AbsoluteFill>;
}

export const figures={D09,D15,D24,D25,D26,D27,D33};
