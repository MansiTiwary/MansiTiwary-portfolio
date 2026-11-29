import { publicAsset } from './publicAsset';
import {useEffect,useRef,useState,type TouchEvent,type KeyboardEvent} from 'react';
import {linkedinProfile} from './PortfolioDetails';
import './memories.css';

const categories=['Leadership & Responsibilities','Anchoring & Public Speaking','Achievements & Recognition','Hackathons & Innovation','Campus Events','Professional Milestones'];
interface Photo {src:string;alt:string;category:string;event?:string;role?:string;description?:string;date?:string;contribution?:string;postUrl?:string}
export function MemoryGallery(){
  const [photos,setPhotos]=useState<Photo[]>([]),[status,setStatus]=useState('Loading photographs…');
  const [category,filter]=useState('All'),[index,select]=useState(0),[paused,pause]=useState(false),[hover,setHover]=useState(false),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(true);
  const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),start=useRef<[number,number]|null>(null);
  const list=category==='All'?photos:photos.filter(p=>p.category===category);
  const count=list.length,photo=list[index];
  useEffect(()=>{
    const controller=new AbortController();
    fetch(publicAsset('/assets/memories/photos.json'),{signal:controller.signal}).then(async r=>{if(!r.ok)throw Error();const entries:Photo[]=await r.json();setPhotos(entries.filter(p=>p?.src&&p.alt&&categories.includes(p.category)));setStatus('Event photographs have yet to be added.')}).catch(()=>{if(!controller.signal.aborted)setStatus('The photographs could not be loaded.')});
    const media=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);
    const observer=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));observer.observe(root.current!);
    return ()=>{controller.abort();observer.disconnect();media.removeEventListener('change',sync)};
  },[]);
  useEffect(()=>{if(count<2||paused||hover||!visible||reduced)return;const id=setInterval(()=>select(i=>(i+1)%count),6500);return()=>clearInterval(id)},[count,paused,hover,visible,reduced]);
  function move(step:number){if(count>1){pause(true);select(i=>(i+step+count)%count)}}
  function key(e:KeyboardEvent){if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}
  function swipe(e:TouchEvent){if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];start.current=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)}
  const gestures={onTouchStart:(e:TouchEvent)=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]},onTouchEnd:swipe};
  function controls(){return <div className="mem-controls"><button disabled={count<2} aria-label="Previous photograph" onClick={()=>move(-1)}>←</button><span>{index+1} / {count}</span><button disabled={count<2} aria-label="Next photograph" onClick={()=>move(1)}>→</button></div>}
  function caption(){return photo&&<figcaption><small>{photo.category}</small><h3>{photo.event||photo.alt}</h3>{(photo.role||photo.date)&&<p>{[photo.role,photo.date].filter(Boolean).join(' · ')}</p>}{photo.description&&<p>{photo.description}</p>}{photo.contribution&&<p>{photo.contribution}</p>}{photo.postUrl&&/^https:\/\/(www\.)?linkedin\.com\/(posts\/|feed\/update\/)/.test(photo.postUrl)&&<a href={photo.postUrl} target="_blank" rel="noreferrer">View Original LinkedIn Post ↗</a>}</figcaption>}
  return <div ref={root} className="memory-gallery" data-visible={visible} onKeyDown={key} onFocus={()=>pause(true)} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
    <svg className="mem-sky" viewBox="0 0 400 140" aria-hidden="true"><path d="m8 70 53-41 70 54 60-30 64 39 52-72 77 39"/>{[[8,70],[61,29],[131,83],[191,53],[255,92],[307,20],[384,59]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.3"/>)}</svg>
    <header><h2 id="memories-title">BEYOND THE CODE</h2><p>A collection of moments that shaped my leadership, strengthened my confidence, and defined my journey beyond academics.</p></header>
    {photos.length>0?<><div className="mem-filters" role="group" aria-label="Photograph categories">{['All',...categories].map(c=><button key={c} aria-pressed={c===category} disabled={c!=='All'&&!photos.some(p=>p.category===c)} onClick={()=>{filter(c);select(0);pause(true)}}>{c}</button>)}</div>
    {photo&&<><figure><div className="mem-stage" {...gestures} onPointerMove={e=>{if(!reduced&&e.pointerType==='mouse'){const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-b.left)/b.width-.5)*5+'deg')}}} onPointerLeave={e=>e.currentTarget.style.removeProperty('--tilt')}>
    {(count>2?[-1,0,1]:count===2?[0,1]:[0]).map(offset=>{const p=list[(index+offset+count)%count];return <button className="mem-frame" key={p.src} data-side={offset} aria-label={offset?'Show '+p.alt:'Enlarge '+p.alt} onClick={()=>{if(offset)move(offset);else{pause(true);dialog.current?.showModal()}}}><img src={publicAsset(p.src)} alt={p.alt} loading="lazy" decoding="async"/></button>})}</div>{caption()}</figure>{controls()}{count>1&&!reduced&&<button onClick={()=>pause(!paused)}>{paused?'Resume rotation':'Pause rotation'}</button>}
    <dialog ref={dialog} className="mem-lightbox" aria-label="Enlarged photograph"><button autoFocus onClick={()=>dialog.current?.close()}>Close ×</button><figure {...gestures}><img src={publicAsset(photo.src)} alt={photo.alt}/>{caption()}</figure>{controls()}</dialog></>}</>:<p className="mem-empty" role="status">{status} <a href={linkedinProfile+'recent-activity/all/'}>View LinkedIn activity ↗</a></p>}
  </div>
}
