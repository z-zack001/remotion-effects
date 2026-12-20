import React from 'react';
import {Media, Text, Film, clamp, ease, range, serif, sans} from './shared';

// Timing is relative to each cut. Props can stretch it without re-timing the layers.
const fill = {position:'absolute', inset:0};
const ink = '#090909';
const smooth = (t,a,b) => ease(range(t,a,b));
const scale = k => 'scale('+k+')';
const move = x => 'translateX('+x+'px)';
const glow = (n=1) => '0 0 '+(12*n)+'px #fff9,0 0 '+(42*n)+'px #fff9,0 0 '+(95*n)+'px #fff5';
const Dark = ({children, style}) => <div style={{...fill,background:'#050505',overflow:'hidden',...style}}>{children}</div>;
const still = (t,p) => ({transform:scale(1+.055*t*p.strength)});

// The flag is geometry, so it remains sharp at the large scale of D11.
const Flag = ({paper=false}) => <svg viewBox="0 0 1920 1080" style={{...fill,width:'100%',height:'100%'}}>
  {paper && <rect width="1920" height="1080" fill="#c4c0b8"/>}
  <g transform="translate(960 540) rotate(33.69)">
    <circle r="270" fill="#153766"/>
    <path d="M-270 0 A270 270 0 0 1 270 0 A135 135 0 0 0 0 0 A135 135 0 0 1 -270 0" fill="#ad1827"/>
  </g>
  {[[33.69,[0,0,0]],[146.31,[1,0,1]],[213.69,[1,1,1]],[-33.69,[0,1,0]]].map(([angle, pattern])=>
    <g key={angle} transform={'translate(960 540) rotate('+angle+') translate(-495 0)'} fill="#020202">
      {pattern.map((split,i)=><g key={i} transform={'translate('+(60*(i-1)-20)+' 0)'}>
        {split ? <><rect y="-135" width="40" height="123"/><rect y="12" width="40" height="123"/></>:<rect y="-135" width="40" height="270"/>}
      </g>)}
    </g>)}
</svg>;

const FlagWord = ({p,t}) => {
  const open=smooth(t,.224,.49), light=smooth(t,.475,.522);
  return <Dark>
    {t<.227 ? <Media src={p.mediaA} style={still(t,p)}/> : <>
      <div style={{...fill,opacity:.42*open,transform:scale(1+.09*t*p.strength)}}>
        {p.mediaB ? <Media src={p.mediaB}/> : <Flag paper/>}
        <svg viewBox="0 0 1920 1080" style={{...fill,width:'100%',height:'100%'}} fill="#000">
          {Array.from({length:26},(_,i)=>{
            const x=319+50*i, edge=50+225*Math.pow(1-Math.abs(i-12.5)/12.5,4);
            return <g key={i}><rect x={x} y={0} width={4+(i*17)%14} height="1080"/>
              <rect x={x} width={51} height={edge+i*67%68}/>
              <rect x={x} width={51} y={1080-edge-i*27%88} height="380"/>
            </g>;
          })}
          <rect width="325" height="1080"/><rect x="1615" width="310" height="1080"/>
        </svg>
        <div style={{...fill,background:'radial-gradient(ellipse at 52% 45%, #0002 15%,#0006 56%,#000 82%)'}}/>
      </div>
      <div style={{...fill,opacity:light,transform:scale(1+.08*(1-light)*p.strength)}}>
        <Text size={356} max={1220} color={p.accent} style={{textShadow:glow(.6*p.strength)}}>{p.title}</Text>
      </div>
      <Film/>
    </>}
  </Dark>;
};

const Plate = ({p,t}) => {
  const s=p.subtitle || '', intro=t<.505, reveal=smooth(t,.565,.754);
  const typed=Array.from(s).slice(0,Math.ceil(range(t,.202,.306)*Array.from(s).length)).join('');
  const width=Math.min(1550,Math.max(550,Math.max(Array.from(p.title).length,Array.from(s).length)*184+80));
  const size=Math.min(186,(width-60)/Math.max(Array.from(p.title).length,Array.from(s).length,1));
  const rect={position:'absolute',left:(1920-width)/2,top:540-size*.535,width,height:size*1.07};
  if(t<.156 && p.mediaC) return <Media src={p.mediaC} style={still(t,p)}/>;
  return <Dark>
    <Media src={intro?p.mediaA:p.mediaB||p.mediaA} style={{
      filter:'saturate(.3) brightness(1.08)',transform:scale(1+.085*t*p.strength)}}/>
    <div style={{...fill,background:'#ffefde36'}}/>
    {intro ? <Text size={98} max={1420} color={ink} style={{textShadow:'0 0 18px #fff8'}}>{typed+(t>.2&&t<.306?'_':'')}</Text>
      : <>
        <Text size={size} max={width-35} color={ink} style={{textShadow:'0 0 20px #fff8'}}>{s}</Text>
        <div style={{...fill,clipPath:'inset(0 '+(960+width/2-width*reveal)+'px 0 0)'}}>
          <div style={{...rect,background:ink}}/>
          <Text size={size} max={width-35} color={p.accent}>{p.title}</Text>
        </div>
      </>}
  </Dark>;
};

const Focus = ({p,t}) => {
  if(t<.334) return <Media src={p.mediaA} style={still(t,p)}/>;
  const k=range(t,.334,.985), clear=smooth(t,.334,.523);
  // Only the tail is in focus in the source. Keep the final three glyphs inside the frame.
  const glyphs=Array.from(p.title);
  const tail=glyphs.slice(-3).join(''),rest=glyphs.slice(0,-3).join('');
  const fs=tail.length<3?398:390;
  return <Dark>
    <div style={{...fill,transform:scale(1+.037*k*p.strength),filter:'blur('+((1-clear)*17*p.strength)+'px)'}}>
      <Media src={p.mediaB||p.mediaA} style={{filter:'grayscale(1) brightness(.49)',transform:scale(1.22)}}/>
      <div style={{position:'absolute',left:0,top:340,height:400,width:1300,background:'#fff',color:p.accent,
        display:'flex',alignItems:'center',justifyContent:'flex-end',paddingRight:55,boxSizing:'border-box',
        whiteSpace:'nowrap',fontFamily:serif,fontSize:fs,fontWeight:900,lineHeight:1}}>
        <span style={{flexShrink:0}}>{rest}{tail}</span>
      </div>
    </div>
    <Film/>
  </Dark>;
};

const GameCard = ({p,k,src,fade,burst,walk}) => {
  const title=Array.from(p.title);
  const mid=Math.ceil(title.length/2);
  const shift=(1-k)*155*p.strength;
  const style={textShadow:'0 0 6px #fff5,0 3px 26px #110a05ef',fontWeight:700};
  return <div style={{...fill,opacity:fade,transform:scale(1+burst*.94*p.strength),filter:'blur('+(burst*8*p.strength)+'px)'}}>
    <div style={{...fill,background:'radial-gradient(ellipse at 51% -15%,#e3d5a9 3%,#34413a 23%,#09110f 62%)'}}/>
    <Media src={src} style={{transform:'translateY(23%) '+scale(1+.05*walk*p.strength),filter:'brightness(.91) saturate(.94)',
      maskImage:'linear-gradient(to bottom,transparent,black 19%)'}}/>
    <div style={{...fill,background:'radial-gradient(ellipse at 50% 8%,#fff9bb55 0%,#4d422200 48%,#04191277 93%)'}}/>
    <div style={{...fill,transform:'translate('+(130*walk)+'px,'+(120*walk-42)+'px) rotate('+(-9+8*walk)+'deg) scale(1.5)',mixBlendMode:'multiply',opacity:.48,maskImage:'radial-gradient(ellipse 16% 28%,#0002,black)'}}>
      {p.mediaC?<Media src={p.mediaC}/>:<Flag/>}
    </div>
    <Text y={245} size={144} color={p.accent} max={920} style={{...style,opacity:smooth(k,0,.45)}}>{p.subtitle}</Text>
    {title.length===1?<Text size={204} y={590} color={p.accent} style={{...style,opacity:k}}>{p.title}</Text>:
      [title.slice(0,mid),title.slice(mid)].map((a,i)=>
        <Text key={i} x={i?1485-shift:435+shift} y={590} max={525} size={198} color={p.accent}
          style={{...style,opacity:smooth(k,.22,.91)}}>{a.join('')}</Text>)}
  </div>;
};

const TitleIn = ({p,t}) => {
  const fade=smooth(t,.375,.472), k=smooth(t,.425,.604);
  return <Dark>
    {fade<1 && <Media src={p.mediaA} style={{filter:'grayscale(1) brightness(.8) blur('+7*fade+'px)',transform:scale(1+(.06*t+.24*fade)*p.strength)}}/>}
    {fade>0 && <GameCard p={p} k={k} src={p.mediaB||p.mediaA} fade={fade} burst={0} walk={range(t,.38,1)}/>}
    <Film/>
  </Dark>;
};

const TitleOut = ({p,t}) => {
  const burst=Math.pow(range(t,.385,.485),2.4);
  const bloom=smooth(t,.45,.504)*(1-smooth(t,.509,.605));
  return <Dark>
    {t<.474 && <GameCard p={p} k={1} src={p.mediaA} fade={1} burst={burst} walk={1+t}/>}
    {t>=.474 && <Media src={p.mediaB||p.mediaA} style={{transform:scale(1+.15*(1-smooth(t,.474,.6))*p.strength),filter:'blur('+bloom*6+'px)'}}/>}
    <div style={{...fill,opacity:clamp(bloom*p.strength),mixBlendMode:'screen',
      background:'radial-gradient(ellipse 29% 66% at 10% 28%,white 0%,#fffff8 24%,#ffda8dca 40%,#ff902225 64%,transparent 85%),radial-gradient(ellipse 54% 41% at 26% 9%,#ffe8acbc,transparent)'}}/>
  </Dark>;
};

const Reflection = ({p,t}) => {
  const media=smooth(t,.326,.502), dark=1-smooth(t,.35,.536);
  return <Dark>
    <Media src={p.mediaA} style={{opacity:media,...still(t,p)}}/>
    <div style={{...fill,opacity:dark,transform:scale(1+.058*t*p.strength)}}>
      <Text y={451} size={374} color={p.accent} max={1440}>{p.title}</Text>
      <div style={{...fill,transformOrigin:'0 0',transform:'translateY(1228px) scaleY(-.9)',opacity:.24,maskImage:'linear-gradient(transparent 14%,black 53%)'}}>
        <Text y={451} size={374} color={p.accent} max={1440}>{p.title}</Text>
      </div>
      <Film/>
    </div>
  </Dark>;
};

// Two hand-shaped tapered strokes. A replacement title uses a travelling brush edge.
const Human = ({p,t}) => {
  if(t<.247) return <Media src={p.mediaA} style={still(t,p)}/>;
  const a=smooth(t,.304,.533), b=smooth(t,.484,.68);
  const s=range(t,.302,.68);
  return <Dark>
    <Media src={p.mediaB||p.mediaA} style={{filter:'grayscale(1) brightness(.44)',transform:scale(1+.05*t*p.strength)}}/>
    {p.title.trim()==='人' ? <svg viewBox="0 0 1920 1080" style={{...fill,width:'100%',height:'100%'}} fill={p.accent}>
      <svg width="1920" height={373+341*a} overflow="hidden">
        <path d="M928 374 Q966 381 983 392 L970 415 Q963 513 921 591 Q874 676 779 713 L772 709 Q905 615 921 451 Q927 400 923 378 Z"/>
      </svg>
      <svg width="1920" height={423+291*b} overflow="hidden">
        <path d="M948 431 L960 427 Q995 591 1158 680 L1158 685 Q1133 686 1104 709 Q1007 643 948 431 Z"/>
      </svg>
    </svg> : <div style={{...fill,clipPath:'polygon(0 0,'+(-15+135*s)+'% 0,'+(-20+135*s)+'% 100%,0 100%)'}}>
      <Text max={1450} size={340} color={p.accent}>{p.title}</Text>
    </div>}
    <Film/>
  </Dark>;
};

const WhitePage = ({p,t}) => {
  const x=1-Math.pow(1-range(t,.151,.66),2.2);
  const size=Math.min(232,1150/Math.max(1,Array.from(p.subtitle).length));
  const width=Math.min(1500,size*Array.from(p.subtitle).length+210);
  const titleSize=Math.min(117,1150/Math.max(1,Array.from(p.title).length));
  const arrowTo=960-titleSize*Array.from(p.title).length/2-36;
  return <Dark>
    <div style={{...fill,transform:move(-x*1920)}}>
      <Media src={p.mediaA} style={{filter:'blur('+5*p.strength+'px) brightness(.67)',transform:scale(1.08)}}/>
      <div style={{position:'absolute',left:958,top:0,height:'100%',borderLeft:'5px dashed white'}}/>
      <div style={{position:'absolute',left:960-width/2,top:395,width,height:290,background:'#fff'}}/>
      <Text size={size} max={width-120} color={p.accent}>{p.subtitle}</Text>
    </div>
    <div style={{...fill,transform:move(1920*(1-x)),background:'#fbfaf7'}}>
      <Text size={titleSize} max={1290} color={p.accent}>{p.title}</Text>
      <div style={{...fill,filter:'invert(1)',opacity:.46}}><Film/></div>
    </div>
    <svg style={{...fill,width:'100%',height:'100%',transform:move(-1920*x)}} viewBox="0 0 1920 1080" overflow="visible">
      <line x1={960+width/2} x2={1920+arrowTo} y1="540" y2="540" stroke={ink} strokeWidth="4" strokeDasharray="11 9"/>
      <path transform={'translate('+(1920+arrowTo)+' 540)'} d="M0 0 L-23 -13 L-18 0 L-23 13 Z" fill={ink}/>
    </svg>
  </Dark>;
};

const LineFlash = ({p,t}) => {
  const cut=.368, bar=smooth(t,.249,.392)*(1-smooth(t,.476,.546));
  const shift=smooth(t,.349,.545);
  const light=smooth(t,.341,.439)*(1-smooth(t,.453,.55));
  const strength=light*p.strength;
  return <Dark>
    {t<cut ? <Media src={p.mediaA} style={{filter:'grayscale(1) brightness(.76)',...still(t,p)}}/> :
      <Text size={154} max={1480} weight={700} color={p.accent} style={{opacity:smooth(t,cut,.67),
        textShadow:glow(smooth(t,.52,.91)*p.strength*.66)}}>{p.title}</Text>}
    {bar>0 && <div style={{...fill,transform:move(867-867*shift)}}>
      <div style={{position:'absolute',inset:'-18% -50%',background:'radial-gradient(ellipse 4% 84%,white,transparent 84%),radial-gradient(ellipse 52% 95%,#fff6,transparent)',opacity:clamp(strength)}}/>
      <div style={{position:'absolute',width:24+83*strength,height:1030*bar,top:540-515*bar,left:948-41.5*strength,
        background:'white',filter:'blur('+strength*38+'px)',boxShadow:'0 0 '+strength*86+'px white'}}/>
    </div>}
    {t>=cut && <Film/>}
  </Dark>;
};

const Answer = ({p,t}) => {
  if(t<.283) return <Media src={p.mediaA} style={still(t,p)}/>;
  const a=smooth(t,.283,.344),b=smooth(t,.333,.5);
  return <Dark>
    <div style={{...fill,opacity:a,transform:scale(1+.041*(1-b)*p.strength)}}>
      <Text size={247} max={1440} weight={700} color={p.accent} style={{textShadow:glow((1.75-.75*b)*p.strength)}}>{p.title}</Text>
    </div>
    <Film/>
  </Dark>;
};

const Signature = ({p,t}) => {
  const chars=Array.from(p.title), typing=range(t,.27,.664), lines=smooth(t,.28,.697);
  return <Dark>
    {t<.304 && <Media src={p.mediaA} style={{opacity:1-smooth(t,.21,.302),...still(t,p)}}/>}
    {t>.27 && <>
      {[173,1436].map(x=><div key={x} style={{position:'absolute',left:x,top:538,width:311,height:4,background:p.accent,opacity:lines,transform:scale(1-.1*(1-lines)*p.strength)}}/>)}
      <Text y={530} size={107} max={881} weight={900} font={sans} color={p.accent}>{chars.slice(0,Math.ceil(typing*chars.length)).join('')}</Text>
      <Text y={633} size={27} max={780} font={sans} color={p.accent} weight={500} style={{letterSpacing:4,opacity:smooth(t,.396,.606)}}>{p.subtitle}</Text>
    </>}
  </Dark>;
};

export const titles = {
  D04:FlagWord, D05:Plate, D06:Focus, D10:TitleIn, D11:TitleOut, D12:Reflection,
  D14:Human, D20:WhitePage, D22:LineFlash, D36:Answer, D37:Signature,
};
