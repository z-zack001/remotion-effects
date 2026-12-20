import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {JudicialEffect,presets} from './Presets';
import items from './catalog.json';
import './gallery.css';

const number=n=>String(n).padStart(2,'0');
const code=n=>'Judicial-'+number(n);
const base='./previews/judicial/';
const fromURL=()=>items.some(x=>x.id===+location.hash.slice(1))?+location.hash.slice(1):16;
const defaults=n=>({...presets[n],ink:'#ffffff',accent:'#bf2332',media:'',media2:'',background:''});
const filename=url=>url?decodeURIComponent(url.split('#').at(-1)):'';
const kinds=['全部','字幕','缩放','分屏','转场'];
function InputFile({name,value,onpick}){
 return <div className="slot">
 <label title={filename(value)||name}><span>{name}</span>
 <span>{filename(value)||'＋ 选图片或视频'}</span>
 <input type="file" accept="image/*,video/mp4,video/webm,video/quicktime" onChange={e=>{
  const f=e.target.files?.[0];
  if(f)onpick(URL.createObjectURL(f)+'#'+encodeURIComponent(f.name));
  e.target.value='';
 }}/></label>
 {value&&<button onClick={()=>onpick('')} aria-label="移除素材">×</button>}
 </div>
}
function App(){
 const [id,choose]=useState(fromURL),[stored,save]=useState({}),[filter,setFilter]=useState('全部'),[query,search]=useState(''),[speed,setSpeed]=useState(1),[show,setShow]=useState(false);
 const player=useRef(null), current=items[id-1], p=stored[id]??defaults(id);
 const update=patch=>save(all=>({...all,[id]:{...(all[id]??defaults(id)),...patch}}));
 useEffect(()=>{const fn=()=>choose(fromURL());window.addEventListener('hashchange',fn);return ()=>window.removeEventListener('hashchange',fn)},[]);
 useEffect(()=>{document.title=current.name+' · 司法的共识';setShow(false)},[id]);
 const open=n=>{location.hash=number(n);choose(n);window.scrollTo({top:0,behavior:'smooth'})};
 const renderProps={id,...p};
 const list=items.filter(r=>(filter==='全部'||r.tags.includes(filter))&&[r.name,code(r.id),...r.tags,presets[r.id].title].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const attach=(key,name)=><InputFile name={name} value={p[key]} onpick={v=>{if(p[key])URL.revokeObjectURL(p[key].split('#')[0]); update({[key]:v})}}/>;
 const download=()=>{
  const json={...p};
  for(const key of ['media','media2','background']) json[key]=filename(json[key]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:'application/json'}));
  a.download=code(id)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);setShow(true);
 };
 return <main className="shell">
 <header className="head row"><a className="brand" href="./index.html"><svg width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" strokeWidth="2" fill="none"><path d="M8 3H3V23H8M18 3H23V23H18M10 8L17 13L10 18Z"/></svg> Remotion 动效库</a><span className="muted">/</span>司法的共识<span className="space"/><a href="./src/judicial/README.md" target="_blank">使用说明 ↗</a></header>
 <div className="workspace">
 <section className="stage">
 <div className="row heading"><h1><em>{number(id)}</em>{current.name}</h1><span className="space"/><span className="spec">1080p　60 fps　{p.seconds.toFixed(1)} s</span></div>
 <div className="player"><Player component={JudicialEffect} inputProps={renderProps} compositionWidth={1920} compositionHeight={1080} fps={60} key={id} ref={player}
 durationInFrames={Math.round(p.seconds*60)} style={{width:'100%'}} controls loop autoPlay initiallyMuted playbackRate={speed} showVolumeControls={false} clickToPlay
 errorFallback={()=> <div style={{padding:30}}>预览失败，请更换浏览器支持的图片、MP4 或 WebM 文件。</div>}/></div>
 <div className="transport row">
 <button onClick={()=>{player.current.seekTo(0);player.current.play()}}>↺ 重播</button>
 {[.25,.5,1].map(s=><button key={s} className={s===speed?'active':''} onClick={()=>setSpeed(s)}>{s}×</button>)}
 <span className="space"/><a className="btn" download href={base+code(id)+'.mp4'}>下载原版 MP4 ↓</a>
 </div>
 <div className="row sub"><code>{code(id)}</code><span>{current.tags.join('　/　')}</span><span className="space"/><a href={'./src/judicial/'+current.source+'.jsx'} target="_blank">组件源码 ↗</a></div>
 </section>
 <aside className="edit">
 <div className="row"><strong>编辑预设</strong><span className="space"/><button className="plain" onClick={()=>{save(all=>({...all,[id]:defaults(id)}));setShow(false)}}>恢复默认</button></div>
 <div className="fields" key={id}>
 <label>标题或署名<input value={p.title} onChange={e=>update({title:e.target.value})}/></label>
 <label>底部字幕 <span className="muted">用 | 分句</span><textarea rows={2} value={p.subtitle} onChange={e=>update({subtitle:e.target.value})}/></label>
 {!!p.labels.length&&<details><summary>图中文字与注记　{p.labels.length} 项</summary>
 {p.labels.map((v,i)=><label key={i}><small>{number(i+1)}</small><input value={v} onChange={e=>update({labels:p.labels.map((s,j)=>j===i?e.target.value:s)})}/></label>)}</details>}
 <div className="row styles"><label>时长（秒）<input type="number" min=".5" max="120" step=".1" key={'s'+id} value={p.seconds} onChange={e=>{const v=e.target.valueAsNumber;if(v>=.5&&v<=120)update({seconds:Math.round(v*10)/10})}}/></label>
 <label>强调色<input type="color" value={p.accent} onChange={e=>update({accent:e.target.value})}/></label>
 <label>字幕色<input type="color" value={p.ink} onChange={e=>update({ink:e.target.value})}/></label></div>
 {attach('media',current.main)}
 {current.alt&&attach('media2',current.alt)}
 {attach('background',[19,20,21].includes(id)?'纸洞内景':'底层背景')}
 </div>
 <button className="primary" onClick={download}>保存当前参数 JSON ↓</button>
 {show?<div className="hint">将所选素材放入工程 public 文件夹，再用保存的 JSON 渲染。<code>node src/judicial/custom.cjs {code(id)}.json</code></div>:<div className="hint">文件在本地预览。参数只记录文件名，导出自定义 MP4 的方法见使用说明。</div>}
 </aside></div>
 <section className="catalog">
 <div className="row options"><h2>全部预设 <small>{list.length}</small></h2><span className="space"/>{kinds.map(k=><button key={k} className={k===filter?'active':''} onClick={()=>setFilter(k)}>{k}</button>)}
 <input aria-label="搜索预设" placeholder="搜索名称或编号" value={query} onChange={e=>search(e.target.value)}/></div>
 <div className="cards">{list.map(r=><button className={'tile '+(id===r.id?'picked':'')} onClick={()=>open(r.id)} key={r.id}>
 <img src={base+code(r.id)+'.jpg'} loading="lazy" alt=""/><div className="row"><em>{number(r.id)}</em><span>{r.name}</span></div>
 </button>)}</div>
 {!list.length&&<p>未找到匹配的预设。</p>}
 </section></main>
}
createRoot(document.getElementById('root')).render(<App/>);
