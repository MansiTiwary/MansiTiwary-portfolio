import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import tracks from './learning-tracks.json';
import './learning-orbit.css';

const colors = ['#ffd36a', '#67b5ff', '#5ce7bd', '#d296ff'];
const links = [[18,47,55,20],[18,47,55,70],[55,20,94,46],[55,70,94,46],[55,20,55,70]];
function Emblem({ index }: { index: number }) {
  return <div className="orbit-emblem" aria-hidden="true">
    <svg viewBox="0 0 112 90">
      {links.map(([x,y,a,b]) => <g key={[x,y,a,b].join('-')}>
        <path d={index === 1 ? 'M'+x+' '+y+' H'+a+' V'+b : 'M'+x+' '+y+' L'+a+' '+b} />
        <circle cx={x} cy={y} r="2"/><circle cx={a} cy={b} r="2"/>
      </g>)}
      {index === 2 && [18,32,48,65].map((h,i)=><rect key={h} x={26+i*15} y={80-h} width="9" height={h} rx="2"/>)}
    </svg>
    {index < 2 ? <img alt="" src={publicAsset('/skill-icons/'+['python','sap'][index]+'.svg')}/> : index === 3 && <span>Σ · σ</span>}
    {index === 0 && <small>{'{ }　λ　::'}</small>}
  </div>;
}

export function LearningOrbit() {
  const [turn,setTurn]=useState(0);
  const active=((turn%4)+4)%4;
  const [paused,setPaused]=useState(false);
  const [hover,setHover]=useState(false);
  const [visible,setVisible]=useState(false);
  const [reduced,setReduced]=useState(true);
  const section=useRef<HTMLElement>(null);
  const touch=useRef<[number,number] | null>(null);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReduced(media.matches);
    sync(); media.addEventListener('change',sync);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    return ()=>{observer.disconnect();media.removeEventListener('change',sync)};
  },[]);
  useEffect(()=>{
    if(paused || hover || reduced || !visible) return;
    const id=setInterval(()=>setTurn(t=>t+1),7000);
    return ()=>clearInterval(id);
  },[paused,hover,reduced,visible]);
  function move(delta:number){setPaused(true);setTurn(t=>t+delta)}
  return <section ref={section} className="learning-orbit" data-visible={visible} aria-labelledby="learning-title"
    onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>
    <header><small>CONTINUOUS LEARNING</small><h3 id="learning-title">Always Evolving. Never Standing Still.</h3>
    <p>Exploring new technologies, strengthening my expertise, and preparing for the next chapter of my professional journey.</p></header>
    <div className="orbit-stage" tabIndex={0} aria-label="Learning tracks. Use left and right arrow keys." onFocus={()=>setPaused(true)}
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY];setPaused(true)}}
      onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current[0],dy=e.changedTouches[0].clientY-touch.current[1];if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);touch.current=null}}>
      <div className="orbit-core" aria-hidden="true"><i/><i/><i/></div>
      {tracks.map((track,i)=><article key={track.title} aria-hidden={i!==active} data-active={i===active} className="orbit-track"
        style={{'--angle':(i-turn)*90+'deg','--glow':colors[i],zIndex:[4,2,1,2][(i-active+4)%4]} as CSSProperties}
        onClick={()=>{if(i!==active)move((i-active+4)%4===3?-1:(i-active+4)%4);else setPaused(true)}}
        onPointerMove={e=>{if(i!==active||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*6+'deg')}}
        onPointerLeave={e=>e.currentTarget.style.removeProperty('--tilt')}>
        <div className="orbit-face"><Emblem index={i}/><small>0{i+1} / 04</small><h4>{track.title}</h4><p>{track.description}</p>
        {track.company && <div className="orbit-placement"><strong>Placed at {track.company}</strong><span>{track.role} · Placement Secured</span></div>}
        <h5>Currently exploring</h5><ul>{track.topics.map(topic=><li key={topic}>{topic}</li>)}</ul></div>
      </article>)}
    </div>
    <nav aria-label="Learning tracks">{tracks.map((track,i)=><button key={track.title} aria-pressed={active===i} onClick={()=>move((i-active+4)%4===3?-1:(i-active+4)%4)}>{track.title}</button>)}
    {!reduced && <button onClick={()=>setPaused(!paused)} aria-label={paused?'Resume learning orbit':'Pause learning orbit'}>{paused?'▶':'Ⅱ'}</button>}</nav>
  </section>
}

