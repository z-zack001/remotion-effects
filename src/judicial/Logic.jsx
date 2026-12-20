import React from 'react';
import {Media, Figure, serif, sans, mix, ease} from './shared';

// All coordinates here are on the common 1920 × 1080 stage.
// Local progress is normalized to the duration chosen in Studio.
const box=(left,top,width,height)=>({position:'absolute',left,top,width,height});
const fill=box(0,0,'100%','100%');
const mid={display:'flex',alignItems:'center',justifyContent:'center'};
const clamp=(x)=>Math.min(1,Math.max(0,x));
const lin=(t,a,b)=>clamp((t-a)/(b-a));
const sm=(t,a,b)=>{const x=lin(t,a,b); return x*x*(3-2*x)};
const fit=(s,w,size,tracking=0)=>Math.min(size,w/Math.max(1,Array.from(s||'').reduce((acc,ch)=>acc+(/[\x00-\x7f]/.test(ch)?.61:1)+tracking/size,0)));
const item=(p,i)=>p.labels[i]??'';
const lead='0 6px 14px #000b';
const angle=(deg,scale=1)=>'rotate('+deg+'deg) scale('+scale+')';
const local=(x,y,w,h)=>box(x-w/2,y-h/2,w,h);
const cardSlots=[[72,216,330],[565,216,330],[1056,216,330],[844,552,542],[72,552,542],[831,216,555]];
const ribbonBorder='2px solid #d6c599';

function Caption({text,w,size=58,weight=850,tracking=2,style={}}){
  return <div style={{fontFamily:sans,color:'white',fontSize:fit(text,w,size,tracking),fontWeight:weight,
    letterSpacing:tracking,lineHeight:1.13,textShadow:lead,whiteSpace:'nowrap',textAlign:'center',...style}}>{text}</div>
}
function Mark({kind,k,size=125,color='#bd2033'}){
  if(k<=0) return null;
  const s=k<.7?1.1*ease(k,0,.7):mix(1.1,1,sm(k,.7,1));
  return <div style={{...fill,...mid,opacity:clamp(3*k),transform:'scale('+s+')'}}>
    {kind==='?'?<div style={{font:`bold ${size*1.52}px Arial`,lineHeight:1,color:'#fff',textShadow:lead}}>?</div>:
      <svg width={size} height={size} viewBox="0 0 100 100" style={{filter:'drop-shadow(0 5px 6px #12000099)'}}>
        <path d={kind==='x'?'M11 20 L89 79 M85 13 L17 87':'M8 48 L37 77 L92 21'}
          fill="none" stroke={kind==='x'?color:'#8ad62c'} strokeWidth={kind==='x'?19:23}/>
      </svg>}
  </div>
}
// A small courthouse engraving under each headline. User media replaces this layer.
function Seal(){
  return <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
    <g transform="rotate(-11 160 110)" fill="#ddd0af" opacity=".27">
      <path d="M25 92 L158 37 L298 92 Z M26 104 H295 V115 H26Z M15 194H304V205H15Z"/>
      {Array.from({length:6},(_,i)=><path key={i} d="M0 0H26V7H22V59H26V67H0V59H4V7H0Z" transform={'translate('+(36+44*i)+' 118)'}/>)}
    </g>
    <path d="M0 0 H93 L57 200 H0 M260 0 H320V200H226Z" opacity=".26"/>
  </svg>
}
function Card({p,index,photo,enter=1,opacity=1,shade=0,question=0,cross=0,check=0}){
  const [x,y,w]=cardSlots[index],title='「'+item(p,index)+'」',eng=item(p,index+8);
  if(enter<=0||opacity<=0)return null;
  return <div style={{...box(x,y,w,220),overflow:'hidden',border:ribbonBorder,borderRadius:34,
    background:'#121012',opacity:opacity*clamp(enter*2),transform:'translateY('+(1-enter)*38+'px) scale('+(0.84+.16*enter)+')',
    boxShadow:'inset 0 0 1px white,0 9px 16px #0005'}}>
    {photo?<Media src={photo} style={{opacity:.58}}/>:<Seal/>}
    <div style={{...fill,background:'linear-gradient(180deg,#0b090b34,#1107077a 42%,#510307ad 75%,'+p.accent+'c2)'}}/>
    <svg width="154" height="36" viewBox="0 0 154 36" style={{...box(w/2-77,18,154,36),opacity:.8}}>
      <path d="M0 17H60 Q80 14 74 26 Q66 31 64 23 L77 6 L90 23 Q87 31 80 26 Q74 14 94 17 H154 M54 12L60 17L54 22M100 12L94 17L100 22" stroke="#ffe3aa" fill="none" strokeWidth="1.6"/>
    </svg>
    <div style={{...fill,...mid,flexDirection:'column',paddingTop:32,gap:12}}>
      <Caption text={title} w={w-24} size={56} tracking={1} style={{fontFamily:serif,fontWeight:800,color:'#ffdeb2',textShadow:'0 4px 7px #100,0 0 24px #e99248a8'}}/>
      <Caption text={eng} size={17} w={w-44} tracking={.3} style={{fontFamily:'Arial,sans-serif',fontWeight:750,color:'#fff4de'}}/>
    </div>
    <div style={{...fill,background:'#070508',opacity:.8*shade}}/>
    <Mark kind="x" k={cross} size={115} color={p.accent}/>
    <Mark kind="?" k={question} size={126}/>
    <Mark kind="check" k={check} size={105}/>
  </div>
}
function Link({d,v=1,id,content='',reverse=false,fontSize=36}){
  const done=clamp(v);
  if(!done)return null;
  return <>
    <path d={d} id={id} fill="none" stroke="#fafafa" strokeWidth="2.4" strokeDasharray="4 7" opacity={done}
       markerEnd={done>.96?'url(#'+id+'-arr)':undefined} style={!content && !d.includes('Q')?undefined:{clipPath:reverse?'inset(0 0 0 '+((1-done)*100)+'%)':'inset(0 '+((1-done)*100)+'% 0 0)',transformBox:'fill-box'}}/>
    <defs><marker id={id+'-arr'} markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="white"/></marker></defs>
    {content&&<text fontFamily={sans} fill="#fff" fontWeight="bold" fontSize={fontSize} dy={-18} textAnchor="middle" opacity={sm(done,.35,1)}>
      <textPath href={'#'+id} startOffset="50%">{content}</textPath></text>}
  </>
}
// Unrotated board. The parent owns scale and angle to preserve all node positions.
export function Board({p,id=14,t=1,title=p.title,photo,hideQuestion=false}){
  const reveal=id===14;
  const curve=[25,26,32,33,34].includes(id);
  const showX=id===15?sm(t,.16,.32):[16,25].includes(id)?1:0;
  const loseX=id===25?sm(t,.48,.78):curve?1:0;
  const replace=id===41?sm(t,.09,.26):id===42?1:0;
  const ask=hideQuestion?0:id===15?sm(t,.64,.88):[16,25].includes(id)?1:id===26?1-sm(t,.16,.31):
    id===32?1-sm(t,.27,.39):id===41?sm(t,.46,.7):id===42?1:0;
  const yes=id===26?lin(t,.34,.5):id===32?lin(t,.4,.54):[33,34].includes(id)?1:0;
  const focusA=id===40?sm(t,.04,.19)*(1-sm(t,.43,.57)):0;
  const focusB=id===40?sm(t,.43,.57)*(1-sm(t,.74,.95)):0;
  const bright=Math.max(focusA,focusB);
  const show=i=>id===13?0:reveal?ease(t,.055+.175*i,.17+.175*i):1;
  const route=id===25?sm(t,.76,1)*.4:id===26?.4+.6*sm(t,0,.19):id===32?ease(t,.02,.29):1;
  const l=(i,d,val,reverse=false)=><Link d={d} v={val} id={'lc-'+id+'-'+i} reverse={reverse}/>;
  return <div style={{...fill,background:'rgba(10,11,13,.16)',border:'2px solid #fffa',borderRadius:18}}>
    <div style={{position:'absolute',inset:22,border:'2px dashed #fff4',borderRadius:16}}/>
    <div style={{...box(0,45,'100%',118),...mid,flexDirection:'column',opacity:1-.73*bright}}>
      <Caption text={title} w={1210} size={69} tracking={3} style={{color:p.ink}}/>
      <Caption text={item(p,7)} w={1200} size={21} tracking={.4}/>
    </div>
    <svg width="1440" height="836" style={fill}>
      {l(1,'M427 327H541',show(1)*(1-replace))}
      {l(2,'M917 327H1032',show(2)*(1-loseX)*(1-replace))}
      {l(3,'M1218 462V528',show(3)*(1-loseX))}
      {l(4,'M818 662H638',show(4),true)}
      {l(5,'M427 327H809',show(0)*replace)}
      {curve && <Link d="M925 341 Q1140 302 1120 528" v={route} id={'lc-'+id+'-curl'} content={item(p,6)} fontSize={35}/>}
    </svg>
    {cardSlots.map((_,i)=><Card key={i} p={p} index={i} photo={photo}
      enter={show(i)} opacity={i===5?replace:i===2?(1-loseX)*(1-replace):i===1?1-replace:1}
      shade={i===4?Math.max(ask,yes,curve||id===42?1:0,id===41?sm(t,.32,.48):0):i===2?showX:0}
      question={i===4?ask:0} cross={i===2?showX:0} check={i===4?yes:0}/>)}
    {bright>0&&<div style={{position:'absolute',inset:26,borderRadius:18,background:'#050406',opacity:.72*bright}}/>}
    {focusA>0&&<Card p={p} photo={photo} index={2} opacity={focusA}/>}
    {focusB>0&&<Card p={p} photo={photo} index={1} opacity={focusB}/>}
  </div>
}
function Panel({x,y,scale=1,rotate=0,tilt=0,opacity=1,...props}){
  return <div style={{...local(x,y,1440,836),opacity,
    transform:'skewY('+(tilt*.023)+'deg) '+angle(rotate,scale)}}>
    <Board {...props}/>
  </div>
}

// Tilted sheet entering from the right. Its geometry remains independent from the board.
function Ruling({id,t,p}){
  const arrive=id===13?sm(t,.07,.39):1;
  const dark=id===13?sm(t,.38,.64):1;
  const fade=id===16?1-sm(t,.2,.37):1;
  const turn=id===16?sm(t,.02,.32):0;
  const front=id===13?ease(t,.55,.84):1;
  const angleNow=-14*arrive;
  return <>
    {id===16&&<Mesh t={t}/>}
    {fade>0&&<div style={{...box(mix(1980,438,arrive),-230,1570,1840),background:'#fff',overflow:'hidden',opacity:fade,
      transform:'rotate('+angleNow+'deg)',fontFamily:serif,color:'#17181d'}}>
      {p.media2?<Media src={p.media2}/>:<>
        <Caption text={item(p,21)} w={1300} size={69} style={{color:'#131318',marginTop:58,textShadow:'none'}}/>
        {[0,1].map((n)=><div key={n} style={{...box(105,148+n*66,1250,49),fontSize:34,fontWeight:650,letterSpacing:6}}>
          {item(p,15+n)}<div style={{...box(277,7,n?390:505,34),background:'#17171b'}}/></div>)}
        <div style={{...box(105,360,1320,68),borderBottom:'2px solid #a9a9a9',fontSize:34}}>{item(p,17)}</div>
        <div style={{...box(105,472,1320,1240)}}>
          {Array.from({length:22},(_,i)=><div key={i} style={{height:53,display:'flex',alignItems:'center',gap:18,paddingLeft:i%5===0?38:0}}>
            {i<3&&<span style={{whiteSpace:'nowrap',fontSize:32}}>{item(p,i+18)}</span>}
            {Array.from({length:6},(_,j)=><div key={j} style={{height:27,width:120+((i*57+j*113)%142),flexShrink:1,
              opacity:(j+2*i)%4===0||i<2?.98:.46,background:(j+2*i)%4===0||i<2?'#060607':'repeating-linear-gradient(90deg,#454445 0 21px,transparent 21px 26px)'}}/>)}
          </div>)}
        </div>
      </>}
      <div style={{...fill,background:'#030303',opacity:.68*dark}}/>
      <div style={{...box(93,282,618,57),background:'#fff',padding:'5px 28px',fontSize:fit(item(p,14),553,34,4),letterSpacing:4,fontWeight:700,whiteSpace:'nowrap'}}>{item(p,14)}</div>
    </div>}
    {(!turn||turn<1)&&<div style={{...box(mix(-420,166,arrive),284,384,481),overflow:'hidden',background:'#151217',borderRadius:24,
      boxShadow:'0 16px 35px #000b',opacity:1-sm(turn,0,.63)}}>
      <Media src={p.media}/>
      <div style={{...fill,background:'linear-gradient(transparent 66%,#000b)'}}/>
    </div>}
    <Panel id={id} t={t} p={p} x={mix(1210,960,turn)} y={mix(453,459,turn)+32*(1-front)} opacity={front}
      scale={mix(.687,id===16?.81+.047*sm(t,.27,.58):.85,turn)} rotate={angleNow*(1-turn)}/>
  </>
}
const points=[[56,360],[140,103],[452,227],[764,50],[1265,316],[1711,88],[1839,678],[1473,982],[948,808],[220,940],[13,776],[208,592],[764,626],[1340,593],[1020,118]];
function Mesh({t}){
  return <svg width={1920} height={1080} style={{...fill,opacity:.22}} viewBox={[-25*t,-14*t,1920,1080].join(' ')}>
    {points.map(([x,y],i)=><g key={i}>
      <circle cx={x} cy={y} r={i%3===0?18:8} fill="#aaaaaa"/>
      {[1,2,4].map(n=><line key={n} x1={x} y1={y} x2={points[(i+n)%points.length][0]} y2={points[(i+n)%points.length][1]} stroke="#9d9eab" strokeWidth={i%5===0?3:1.5}/>)}
    </g>)}
  </svg>
}
// The non-selected pages share a lightweight SVG tile to keep render costs low.
function Pages({id,t,p}){
  const plain=id===24, active=id<=26;
  const label=plain?p.title:item(p,14);
  const x=1319-t*54,y=739-t*16;
  const tile=(j,k,z,heading,src)=><div style={{...box(500*j-227,684*k-319,454,638),
    transform:'scale('+z+')',background:'white',overflow:'visible',boxShadow:'0 8px 12px #0007'}}>
    {src?<Media src={src}/>:<svg width={454} height={638}><use href={'#pg-'+id}/></svg>}
    {heading&&<div style={{...box(-110,-122,674,108),...mid,flexDirection:'column',opacity:sm(z,.77,1)}}>
      {heading.map((txt,i)=><Caption key={i} w={610} text={txt} size={48} style={{fontFamily:serif,textShadow:'2px 4px 4px #000,0 1px 4px black'}}/>)}
    </div>}
  </div>;
  return <>
    <div style={{...box(x,y,0,0),transform:'rotate(40deg)'}}>
      <svg width={5250} height={4200} style={box(-2727,-2371,5250,4200)}>
        <defs>
          <g id={'pg-'+id}>
            <rect width={454} height={638} fill="#fff"/>
            <text x={227} y={99} fontSize={fit(label,390,39)} fontFamily={serif} textAnchor="middle" fill="#121215">{label}</text>
            {Array.from({length:17},(_,i)=>{
              const left=i%6===0?112:53;
              return <rect key={i} x={left} y={151+i*26} width={(i%6===5?208:398)-left} height="18" rx={4} fill={i<15?'#cfcfd0':'#e3e3e3'}/>
            })}
          </g>
          <pattern id={'pat-'+id} width={500} height={684} patternUnits="userSpaceOnUse"><use href={'#pg-'+id}/></pattern>
        </defs>
        <rect width="100%" height="100%" fill={'url(#pat-'+id+')'} opacity={.33}/>
      </svg>
      {(active||p.media)&&tile(0,0,plain?sm(t,.035,.15):1,active?[item(p,plain?2:17),item(p,plain?3:18)]:null,p.media)}
      {active&&tile(-2,1,plain?sm(t,.42,.53):1,[item(p,plain?0:15),item(p,plain?1:16)],plain?p.media2:'')}
    </div>
    <svg width={1920} height={1080} style={fill}>
      {Array.from({length:16},(_,i)=><rect key={i} x={(i*433)%1950-138} y={((i*573-134*t+1370)%1320)-195}
        width={100+((i*213)%399)} height={62+(i*125)%284} stroke="#fff" strokeWidth={2} fill="none" opacity={.1+.044*Math.cos(6*t+i)}/>)}
    </svg>
  </>
}
// The large punctuation is drawn as a path so its round dot survives font substitution.
function QuestionGlyph({height}){
  return <svg width={height*.58} height={height} viewBox="0 0 290 500">
    <path d="M37 116 C78 6 249 13 249 126 C249 220 145 221 145 320" stroke="white" strokeWidth="68" fill="none"/>
    <circle cx={145} cy={434} r={52} fill="white"/>
  </svg>
}
function Question({id,p,t}){
  const push=id===34, title=p.title, second=item(p,16);
  const s=push?1+.27*sm(t,.053,.257)+.11*sm(t,.432,.975):1;
  const glyph=push?1:sm(t,.575,.86);
  const bar=push?1:ease(t,.417,.59),letters=push?1:sm(t,.52,.63);
  const chars=Array.from(title),w=Math.max(552,Math.min(960,chars.length*109));
  return <div style={{...local(960,519,1120,736),transform:'scale('+s+')'}}>
    <div style={{...fill,...mid,fontFamily:'Arial,sans-serif',fontWeight:600,fontSize:787,lineHeight:.8,color:'white',
      transform:'scale('+(.64+.36*glyph)+')',opacity:.18*glyph}}><QuestionGlyph height={643}/></div>
    <div style={{...box(0,213,1120,139),...mid,fontSize:fit(title,1072,106,2),fontFamily:sans,letterSpacing:2,fontWeight:900,color:p.ink}}>
      {chars.map((ch,i)=><span key={i} style={{textShadow:lead,opacity:push?1:sm(t,.033+.192*i/chars.length,.129+.192*i/chars.length)}}>{ch}</span>)}
    </div>
    <div style={{...local(560,420,w,98),background:p.accent,transform:'scaleX('+bar+')',overflow:'hidden',...mid}}>
      <Caption size={68} w={w-38} text={second} weight={400} tracking={15} style={{fontFamily:'"PingFang SC",'+sans,fontWeight:400,paddingLeft:15,transform:'translateY('+(1-letters)*114+'px)',textShadow:'none',color:p.ink}}/>
    </div>
  </div>
}
function Cases({id,t,p}){
  const q=id>=33;
  const dim=id===24?0:id===25?.828*sm(t,.215,.617):id===26?.828:id===32?.09:id===33?.09+.67*sm(t,.02,.188):.76;
  return <>
    <Pages id={id} t={t} p={p}/>
    <div style={{...fill,background:'#000',opacity:dim}}/>
    {id!==24&&<Panel p={p} id={id} photo={p.media2} t={t} x={948} y={458}
      title={q?item(p,15):p.title} scale={id===25?mix(.54,.771,ease(t,.13,.38)):id===26?.77+.047*t:.755+.033*t}
      opacity={id===25?sm(t,.157,.26):id===34?1-sm(t,.015,.275):1}/>}
    {q&&<div style={{...fill,background:'#000',opacity:id===33?.59*sm(t,.02,.2):.59*(1-sm(t,.015,.275))}}/>}
    {q&&<Question id={id} p={p} t={t}/>}
  </>
}

// The six leaves flip around their respective upper-left corners, one at a time.
function Rights({id,t,p,withoutLead=false}){
  const start=id===36, all=start?sm(t,.11,.2):1;
  const leadOut=start?1-sm(t,0,.15):0;
  const duo=start?0:ease(t,.01,.128),third=start?0:ease(t,.205,.348);
  return <>
    {leadOut>0&&<div style={{...box(277,130,1418,680),opacity:leadOut,borderRadius:32,overflow:'hidden'}}>
      <Media src={p.media}/>
    </div>}
    <div style={{...box(158,110,636,703),border:'2px solid #fffa',borderRadius:16,opacity:all}}>
      <div style={{...box(0,35,632,104),...mid,flexDirection:'column',gap:8}}>
        <Caption size={70} text={p.title} w={592} tracking={5} style={{color:p.ink}}/>
        <Caption size={18} text={item(p,6)} w={545} tracking={1.5}/>
      </div>
      {Array.from({length:6},(_,i)=>{
        const v=start?lin(t,.316+i*.097,.447+i*.097):1;
        const r=sm(v,0,1);
        if(!v)return null;
        const x=76+256*(i%2),y=179+167*Math.floor(i/2);
        return <div key={i} style={{...box(x,y,226,141),transform:'perspective(860px) rotateY('+(-64+64*r)+'deg) skewY('+(-5+5*r)+'deg)',
            transformOrigin:'top left',borderRadius:6,background:i===3?p.accent:'#2d2d2ecf',overflow:'hidden',
            boxShadow:'0 0 17px #ffffff40',opacity:clamp(v*3),
            clipPath:'polygon(0 0,100% 0,100% '+r*100+'%,'+(56+r*44)+'% '+(82+r*18)+'%,'+r*100+'% 100%,0 100%)'}}>
          {start&&p.media2&&<Media src={p.media2} style={{opacity:i===3?.22:.36}}/>}
          <div style={{...fill,background:'linear-gradient(137deg,#fff3,transparent 50%,#0003)'}}/>
          <div style={{...fill,...mid,flexDirection:'column',gap:9,transform:'skewX(-8deg)',opacity:sm(v,.36,.95)}}>
            <Caption text={item(p,i)} size={45} w={206} tracking={3} style={{color:p.ink}}/>
            <Caption text={item(p,7+i)} size={17} w={206} tracking={.1}/>
          </div>
        </div>
      })}
    </div>
    {duo>0&&<div style={{...fill,opacity:duo,transform:'translateX('+(1-duo)*123+'px)'}}>
      <Figure kind="other" style={box(1591,300,166,513)}/>
      <Figure kind="man" src={p.media2} style={box(1402,277,190,536)}/>
    </div>}
    {third>0&&!withoutLead&&<Figure kind="woman" src={p.media} style={{...box(1152,289+(1-third)*104,181,524),opacity:third}}/>}
    {!start&&<svg width={1920} height={1080} style={fill}>
      <Link d="M1305 278 Q1388 162 1491 271" v={lin(t,.153,.295)} id="court-reason" content={item(p,13)} fontSize={35}/>
      <path id="case-third" d="M1128 318 Q1171 238 1267 277" fill="none"/>
      <text fill="white" textAnchor="middle" fontFamily={sans} fontSize={34} fontWeight="bold" opacity={sm(t,.36,.52)}>
        <textPath href="#case-third" startOffset="50%">{item(p,14)}</textPath>
      </text>
      <path id="case-lower" d="M699 552 Q959 771 1165 517" stroke="#fff" strokeDasharray="5 8" strokeWidth={2} fill="none"
        opacity={sm(t,.51,.75)}/>
      <path d="M695 547 L714 553 L703 565Z" fill="white" opacity={sm(t,.719,.78)}/>
      <text fill="#fff" textAnchor="middle" fontWeight="bold" fontSize={36} dy={40} opacity={sm(t,.69,.85)}>
        <textPath href="#case-lower" startOffset="52%">{item(p,15)}</textPath>
      </text>
    </svg>}
  </>
}
const paperEdge=Array.from({length:1016},(_,i)=>{
  const x=i*2;
  return x+','+(205+.154*x+Math.sin(i*.0613)*8+Math.sin(i*.0054)*26+Math.sin(i*12.1)*5+Math.cos(i*27.36)*3);
}).join(' ');
function Slash({progress}){
  if(progress===0)return null;
  const shape='M0,-1300 L2030,-1300 L2030,530 L'+paperEdge.split(' ').reverse().join(' ')+' Z';
  return <svg style={{...fill,opacity:clamp(progress*5),transform:'translateY('+(1-progress)*710+'px)'}} viewBox="0 0 1920 1080">
    <defs>
      <linearGradient id="slate" x1=".3" y1=".1" x2=".68" y2="1">
        <stop stopColor="#525158"/><stop offset="1" stopColor="#242429"/>
      </linearGradient>
    </defs>
    <path d={shape} fill="#ebe7e4" stroke="#cfccca" strokeWidth="5"/>
    <path d={shape} transform="translate(0 -19) scale(1.002 1.016)" fill="url(#slate)"/>
  </svg>
}
function Tower({x,y,scale,p,word,title,plate=1}){
  return <div style={{...local(x,y,540,704),transform:'scale('+scale+')'}}>
    <div style={{...fill,overflow:'hidden',borderRadius:67,border:'3px dashed '+p.accent,opacity:plate,background:'#08070ad9'}}>
      <div style={{...local(270,352,1024,1024),color:'#ffffff24',fontFamily:'Arial Black,Arial,sans-serif',fontWeight:950,
        fontSize:fit(word,367,144),transform:'rotate(-37deg)',letterSpacing:-4,lineHeight:.98,wordBreak:'break-all'}}>
        {Array.from({length:11},(_,j)=><div key={j} style={{whiteSpace:'nowrap'}}>{(word+' ').repeat(5)}</div>)}
      </div>
      {p.media2&&<Media src={p.media2} style={{opacity:.34}}/>}
      <div style={{...box(0,49,540,98),...mid}}>
        <Caption text={title} size={82} w={487} tracking={17} style={{fontFamily:serif,color:p.ink,paddingLeft:17}}/>
      </div>
    </div>
    <Figure kind="woman" src={p.media} style={box(148,136,244,566)}/>
  </div>
}
function Poster({id,p,t}){
  if(id===38){
    const only=sm(t,.04,.117),go=sm(t,.085,.329);
    return <>
      {only<1&&<div style={{...fill,opacity:1-only}}>
        <Rights id={37} t={1} withoutLead p={{...p,media2:'',title:item(p,1),labels:p.labels.slice(2)}}/>
      </div>}
      <Slash progress={ease(t,.178,.59)}/>
      <Tower x={mix(1243,927,go)} y={mix(486,468,go)} scale={mix(.92,1,go)} plate={sm(t,.133,.298)}
        word={item(p,0)} title={p.title} p={p}/>
    </>
  }
  const leaving=id===42,swap=id===39?sm(t,.024,.335):1;
  const out=leaving?sm(t,.036,.195):0;
  const move=leaving?sm(t,.04,.39):0;
  const punch=leaving?sm(t,.28,.51):0;
  const show=id===39?ease(t,.38,.635):1;
  const cue=leaving?sm(t,.34,.58):0;
  return <>
    <div style={{...fill,opacity:1-out}}>
      <Slash progress={1}/>
      <Tower x={mix(928,350,swap)-608*out} y={mix(466,574,swap)} scale={mix(1,.676,swap)}
        p={p} title={item(p,14)} word={item(p,15)}/>
    </div>
    {leaving&&<div style={{...fill,opacity:move}}>
      <div style={{...fill,background:'linear-gradient(136deg,#030305 46%,#353337 55%,#111116 56%,#080809 85%)'}}/>
      <Mesh t={t}/>
    </div>}
    <Panel id={id} t={t} p={p} x={mix(1221,932,move)+(1-show)*1280} y={mix(496,481,move)} scale={.695+.092*move+.097*punch}
      tilt={-14*(1-move)} rotate={-.84*(1-move)} opacity={show} title={leaving?item(p,16):p.title}
      photo={p.media2} hideQuestion={leaving}/>
    {leaving&&<>
      <div style={{...fill,opacity:.78*cue,background:'#050406'}}/>
      <div style={{...local(mix(963,946,move),mix(649,495,cue),240,236),
         transform:'translateX('+(-305*move*(1-cue))+'px) scale('+(1+3.21*cue)+')',fontSize:135,fontFamily:'Arial,sans-serif',fontWeight:900,
         opacity:1-.53*cue,...mid,color:'white'}}><QuestionGlyph height={108}/></div>
      <QuestionOverlay p={p} t={t}/>
    </>}
  </>
}
function QuestionOverlay({p,t}){
  const key=item(p,18),split=key?p.title.indexOf(key):-1;
  const rise=sm(t,.29,.45),expand=sm(t,.386,.59);
  return <div style={{...local(938,492,1330,254),...mid,flexDirection:'column',gap:20,
    transform:'scale('+(0.75+.12*rise+.13*expand)+')',opacity:rise}}>
    <div style={{fontFamily:serif,fontWeight:700,fontSize:fit(p.title,1320,83,4),textShadow:lead,color:p.ink,letterSpacing:4,whiteSpace:'nowrap'}}>
      {split===-1?p.title:<>{p.title.slice(0,split)}<span style={{color:'#ffea88'}}>{key}</span>{p.title.slice(split+key.length)}</>}
    </div>
    <div style={{width:590,height:86,...mid,background:'linear-gradient(90deg,transparent 0%,'+p.accent+' 0% '+(expand*100)+'%,transparent '+(expand*100)+'%)'}}>
      <Caption text={item(p,17)} size={56} tracking={17} w={552} style={{fontFamily:'"PingFang SC",'+sans,fontWeight:400,paddingLeft:17}}/>
    </div>
  </div>
}
export default function Logic({id,t,p}){
  if(id<=16)return <Ruling {...{id,t,p}}/>;
  if(id<=34)return <Cases {...{id,t,p}}/>;
  if(id<=37)return <Rights {...{id,t,p}}/>;
  return <Poster {...{id,t,p}}/>;
}
