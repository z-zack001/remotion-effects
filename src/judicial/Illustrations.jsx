import React from 'react';
import {useCurrentFrame,useVideoConfig} from 'remotion';

// Anonymous paper cutouts. All proportions live in a 200 × 600 artboard.
export function Standee({kind}) {
  const man=kind==='man', coat=kind==='woman';
  const base=man?'#4e627d':coat?'#b28c72':'#48464d', dark=man?'#1d273b':coat?'#553b32':'#20232d';
  const key=React.useId().replace(/:/g,'');
  return <svg width="100%" height="100%" viewBox="0 0 200 600" style={{display:'block'}}>
    <defs>
      <linearGradient id={key+'j'} x1="0" x2="1" y1=".1" y2=".4">
        <stop stopColor={dark}/><stop offset=".17" stopColor={base}/><stop offset=".27" stopColor={dark}/>
        <stop offset=".38" stopColor={base}/><stop offset=".67" stopColor={base}/><stop offset=".84" stopColor={dark}/><stop offset=".94" stopColor={base}/><stop offset="1" stopColor={dark}/>
      </linearGradient>
      <linearGradient id={key+'h'} x2="0" y2="1"><stop stopColor="#e6e3df"/><stop offset=".6" stopColor="#cfceca"/><stop offset="1" stopColor="#c7c7c6" stopOpacity="0"/></linearGradient>
    </defs>
    <path d="M65 553L48 580Q28 588 41 594L92 591L91 554ZM118 556L114 591L164 594Q175 586 155 579L139 554" fill="#212029" stroke="#9a9491" strokeWidth="2"/>
    <path d="M61 236L49 397L60 571L91 571L98 390L104 315L119 568L150 569L157 433L147 251Z" fill={coat?'#34343d':'#242b39'}/>
    <path d="M76 304L65 397L76 564M129 269L135 399L132 564" fill="none" stroke="#65616a" strokeWidth="2"/>
    <path d="M21 280q-7 43 0 54l13 1 6-26 1-28M162 274l2 53 12 5 7-12-4-46" fill="#b89583"/>
    <path d={man?'M101 76L39 94Q25 99 22 115L11 293L43 298L55 180L45 276L91 285L105 257L117 280L161 277L150 166L158 296L188 291L180 112Q178 96 162 93Z':'M99 74L41 100Q30 109 27 132L12 289L44 293L54 168L55 220L34 453L56 471L164 462L145 222L149 153L161 290L189 289L174 125Q173 100 158 98Z'} fill={'url(#'+key+'j)'} stroke={dark} strokeWidth="3"/>
    <path d="M75 86L103 227L127 86L105 70Z" fill={man?'#e1e3e9':dark}/>
    <path d="M69 87L50 118L72 127L64 138L106 231L79 84ZM130 84L150 119L129 131L141 137L105 235Z" fill={base} stroke={dark} strokeWidth="2"/>
    <path d="M58 235L84 239M124 238L148 233M43 147L35 264M163 167L170 262" fill="none" stroke={dark} strokeWidth="3"/>
    {man?<path d="M95 96L110 96L103 112L111 171L104 200L94 157L100 110Z" fill="#44415a"/>:<><path d="M51 216L146 211L147 228L55 232ZM88 224L61 359L80 356L100 226Z" fill={dark}/><path d="M60 244L51 443M105 230L98 457M136 247L154 449" stroke={dark} strokeWidth="3" opacity=".6"/></>}
    {[0,1,2].map(i=><circle key={i} cx={104} cy={238+i*15} r={3} fill={dark}/>)}
    {coat&&<path d="M151 380L156 331L189 330L197 389L148 389ZM161 332Q167 287 182 332" fill="#29262f" stroke="#85766f" strokeWidth="2"/>}
    <path d={man?'M66 33Q68 1 97 4Q136 0 134 36L130 58L118 75L120 91L103 111L79 87L81 70L69 54Z':'M51 159L63 66Q60 1 96 4Q137 -4 138 54L154 147L123 162L110 130L91 158Z'} fill={'url(#'+key+'h)'}/>
  </svg>
}

export function Host(){
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const k=f/fps,blink=k%2.67>1.86&&k%2.67<1.98;
 return <svg viewBox="0 0 530 490" width="100%" height="100%" style={{display:'block'}}>
  <path d="M21 490L45 355Q51 310 106 293L191 259L197 205L322 199L342 261L430 296Q482 317 487 374L516 490Z" fill="#1d2633"/>
  <path d="M22 489L48 354Q52 319 97 301L201 264L249 365L317 269L414 301L356 319L313 489" fill="#303d53"/>
  <path d="M179 263L249 369L342 260L319 215L205 201Z" fill="#b9735a"/>
  <path d="M185 263L257 343L336 259L358 316L310 388L271 489L225 489L205 374Z" fill="#eee5d6"/>
  <path d="M186 259L136 333L175 349L156 373L224 489L252 489ZM339 257L404 329L365 345L381 367L295 490L265 490Z" fill="#41516a"/>
  <path d="M52 353L125 428L136 489H21M475 350L415 410L398 489H516" fill="#1a202e"/>
  <g transform={'rotate('+(-2+1.1*Math.sin(k*3))+' 264 253)'}>
  <path d="M143 104Q139 34 245 24Q354 22 367 97L353 188Q341 241 288 265Q247 280 196 243L165 201Z" fill="#dfa886"/>
  <path d="M342 80L343 178L290 251L318 239L354 200L363 127L367 94Z" fill="#c58568"/>
  <path d="M166 141Q117 111 139 175L165 197M352 143Q392 118 377 167L353 194" fill="#d69676"/>
  <path d="M151 155L129 94L143 68L128 52L154 50Q187 -1 246 12Q292 1 319 32L364 38L355 56Q390 70 364 148L341 116L331 71Q290 103 237 96L252 78Q222 101 179 100L167 142Z" fill="#18202c"/>
  <path d="M148 81Q202 18 287 32Q209 39 172 83ZM268 20Q322 24 342 48L311 39Z" fill="#364359"/>
  <path d="M182 122Q205 109 231 120M281 118Q308 106 329 117" fill="none" stroke="#3b2928" strokeWidth="7"/>
  {[208,307].map(x=><g key={x}><rect x={x-41} y="128" width="83" height="51" rx="18" fill="#c6e1e8" fillOpacity=".21" stroke="#252333" strokeWidth="7"/><path d={'M'+(x-21)+' 132l-14 26'} stroke="#fff" opacity=".5" strokeWidth="5"/><ellipse cx={x} cy="150" rx="7" ry={blink?1:9} fill="#24202a"/></g>)}
  <path d="M249 143Q257 136 267 143M166 136L144 129M348 136L369 122" stroke="#242330" strokeWidth="7" fill="none"/>
  <path d="M257 149L243 189L262 193" stroke="#ac604e" strokeWidth="4" fill="none"/>
  <path d={'M226 214 Q264 222 295 211 Q264 '+(230+5*Math.sin(k*15))+' 226 214'} fill="#7b3a36"/>
  </g>
 </svg>
}

const colors=['#755348','#9b533c','#33485b','#d4b993','#4b373a','#9d8463','#34444c','#c8c0aa','#774239','#5f554c'];
export function Office(){
 return <div style={{position:'absolute',inset:0,background:'#1c2634',containerType:'size',overflow:'hidden'}}>
  <div style={{position:'absolute',left:'50%',top:'50%',width:'max(100cqw,177.78cqh)',height:'max(100cqh,56.25cqw)',transform:'translate(-50%,-50%)'}}>
   <svg width="100%" height="100%" viewBox="0 0 960 540" style={{position:'absolute'}}>
    <path d="M0 0H348V540H0Z" fill="#213d56"/>
    <path d="M0 66L275 0V339L0 389Z" fill="#45718b"/>
    <path d="M0 193L274 109M65 0V416M241 0V377" stroke="#1c354d" strokeWidth="16"/>
    {Array.from({length:4},(_,r)=><g key={r} transform={'translate(318,'+(r*144-15)+')'}>
     <rect width="655" height="144" fill="#302127"/>
     {Array.from({length:33},(_,i)=>{
      const h=81+(i*19+r*31)%47,w=14+(r*i)%5;
      return <g key={i} transform={'translate('+(20*i+4)+' '+(132-h)+')'}><rect width={w} height={h} fill={colors[(r*7+i*3+i*r)%10]}/><path d={'M2 11h'+(w-4)+' M2 '+(h-16)+'h'+(w-4)} stroke="#ffdda8" strokeWidth="3" opacity=".57"/></g>
     })}
     <rect y="132" width="655" height="12" fill="#644437"/>
     <rect y="131" width="655" height="2" fill="#b58c6b"/>
    </g>)}
    {[318,530,762].map(x=><rect key={x} x={x} width="16" height="540" fill="#463133"/>)}
    <path d="M0 339L287 282L317 451L0 510Z" fill="#122538" stroke="#111922" strokeWidth="12"/>
    <path d="M0 355L276 298L302 430L0 488Z" fill="#497c9e"/><path d="M0 434L119 357L189 401L278 341L299 431L0 488" fill="#36607d"/>
   </svg>
   <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,#17334955,transparent 80%),radial-gradient(ellipse at 50% 60%, transparent 35%, #11102266)'}}/>
   <div style={{position:'absolute',left:'24%',width:'52%',height:'92%',bottom:'-2%'}}><Host/></div>
   <svg width="100%" height="100%" viewBox="0 0 960 540" style={{position:'absolute'}}>
    <path d="M-10 463L175 294L300 359M0 483L177 313L296 372" stroke="#19222c" strokeWidth="11" fill="none"/>
    <circle cx="175" cy="301" r="17" fill="#171c27"/><circle cx="175" cy="301" r="8" fill="#5c6671"/>
    <g transform="rotate(-33 317 354)"><rect x="240" y="325" width="146" height="62" rx="28" fill="#161823"/><rect x="314" y="323" width="82" height="66" rx="28" fill="#252933"/><path d="M310 327v59" stroke="#677181" strokeWidth="5"/></g>
   </svg>
  </div></div>
}
