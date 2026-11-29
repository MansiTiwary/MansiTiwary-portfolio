import { publicAsset } from './publicAsset';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import portfolio from './reference-portfolio.json';
import {github,linkedinProfile,profiles} from './PortfolioDetails';
import {useGithub} from './useGithub';
import './impact-matrix.css';

const metric=(key:string)=>portfolio.metrics.find(m=>m.key===key)!.value;
const links=Object.fromEntries(profiles);
const nodes=[
 {name:'CodeChef',title:'The Consistency Engine',value:metric('codechef_problems'),unit:'+ problems solved',mark:'♢',color:'#f6ce83',x:23,y:17,href:links.CodeChef,description:'Building consistency, algorithmic thinking, and problem-solving skills through continuous coding practice.'},
 {name:'HackerRank',title:'The Skill Matrix',value:metric('hackerrank_problems'),unit:'+ problems solved',mark:'H',color:'#81e3ac',x:77,y:17,href:links.HackerRank,description:'Certifications in Java Basic, SQL Basic and SQL Intermediate.'},
 {name:'LinkedIn',title:'The Professional Network',value:1800,unit:'+ followers',mark:'in',color:'#82cfff',x:84,y:50,href:linkedinProfile,description:'Building a professional community through technical learning, leadership experiences, achievements, and meaningful connections.'},
 {name:'Google Cloud Arcade',title:'The Legend Milestone',unit:'Legend Tier',mark:'♛',color:'#ffdb77',x:75,y:82,href:'',description:'Google Cloud Arcade — Season 2'},
 {name:'GitHub',title:'The Open Source Universe',unit:'Open Source Contributor',mark:'',color:'#cdb0ff',x:25,y:82,href:github,description:'Contributing to frontend development, improving user experience, and building collaborative software solutions.'},
 {name:'LeetCode',title:'Problem-Solving Practice',unit:'Algorithmic practice',mark:'〈',color:'#ffad70',x:16,y:50,href:links.LeetCode,description:'Explore my algorithmic problem-solving practice on LeetCode.'}
];
function GitActivity(){
 const {data,busy,message}=useGithub();
 return <div className="im-events"><small>RECENT PUBLIC ACTIVITY</small>{data?.events?.length?<ul>{data.events.slice(0,3).map(e=><li key={e.id}><a href={'https://github.com/'+e.repo.name}>{e.repo.name}</a> · {e.type.replace(/Event$/,'')} · {e.created_at.slice(0,10)}</li>)}</ul>:<p>{busy?'Retrieving public activity…':message||'No recent public events available.'}</p>}</div>
}
export function ImpactMatrix(){
 const root=useRef<HTMLElement>(null),dialog=useRef<HTMLDialogElement>(null);
 const [selected,setSelected]=useState<number|null>(null),[visible,setVisible]=useState(false),[progress,setProgress]=useState(1),[closing,setClosing]=useState(false);
 const node=selected===null?null:nodes[selected];
 useEffect(()=>{
   let frame=0,started=false;
   const observer=new IntersectionObserver(([entry])=>{
     setVisible(entry.isIntersecting);
     if(!entry.isIntersecting){cancelAnimationFrame(frame);setProgress(1);return}
     if(started||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
     started=true;const start=performance.now();
     function tick(now:number){const t=Math.min(1,(now-start)/1100);setProgress(1-(1-t)**3);if(t<1)frame=requestAnimationFrame(tick)}
     setProgress(0);frame=requestAnimationFrame(tick);
   });observer.observe(root.current!);return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[]);
 useEffect(()=>{if(node)dialog.current?.showModal()},[node]);
 useEffect(()=>{if(!closing)return;const timer=setTimeout(()=>dialog.current?.close(),matchMedia('(prefers-reduced-motion: reduce)').matches?0:160);return()=>clearTimeout(timer)},[closing]);
 const number=(v:number)=>Math.round(v*progress).toLocaleString('en-IN');
 return <section id="activity" ref={root} className="impact-matrix" data-visible={visible} aria-labelledby="activity-title" style={{'--signal':node?.color||'#9be9ee'} as CSSProperties}>
 <header><small>DISCIPLINE • GROWTH • IMPACT</small><h2 id="activity-title">THE IMPACT MATRIX</h2><p>More than numbers — a reflection of discipline, curiosity, and continuous growth.</p></header>
 <div className="im-map" onPointerMove={e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.currentTarget.getBoundingClientRect();const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;e.currentTarget.style.setProperty('--dx',(x-.5)*10+'px');e.currentTarget.style.setProperty('--dy',(y-.5)*8+'px')}} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--dx');e.currentTarget.style.removeProperty('--dy')}}>
 <svg className="im-wires" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">{nodes.map(n=><g key={n.name} stroke={n.color}><path d={`M50 50 Q${(50+n.x)/2} ${n.y} ${n.x} ${n.y}`}/><path className="im-pulse" d={`M50 50 Q${(50+n.x)/2} ${n.y} ${n.x} ${n.y}`}/></g>)}</svg>
 <div className="im-core"><div className="im-rings" aria-hidden="true"><i/><i/><i/></div><b>{number(metric('total_problems'))}+</b><span>TOTAL CODING<br/>PROBLEMS SOLVED</span></div>
 <div className="im-math" aria-hidden="true">Σ <i>O(log n)</i> ∞ <i>{'{ }'}</i></div>
 {nodes.map((n,i)=><button key={n.name} className="im-node" style={{'--x':n.x+'%','--y':n.y+'%','--tint':n.color,'--order':i} as CSSProperties} onClick={()=>setSelected(i)} aria-haspopup="dialog" title={'Inspect '+n.title}>
 <span className="im-mark" aria-hidden="true">{n.name==='GitHub'||n.name==='Google Cloud Arcade'?<img src={publicAsset('/skill-icons/'+(n.name==='GitHub'?'github':'googlecloud')+'.svg')} alt=""/>:n.mark}</span><span><strong>{n.name}</strong><em>{n.value?number(n.value):''}{n.unit}</em></span></button>)}
 </div>
 <small>Coding statistics snapshot · <time dateTime="2026-09-21">21 September 2026</time></small>
 <div className="im-streak"><div><small>CONSISTENCY OVER PERFECTION</small><h3>365+ Days of Coding Discipline</h3></div><figure><div aria-hidden="true"/><figcaption>Decorative streak visualization</figcaption></figure><p>Every problem solved represents another step toward becoming a better engineer.</p></div>
 <dialog ref={dialog} className="im-detail" data-closing={closing} aria-labelledby="im-detail-title" onCancel={e=>{e.preventDefault();setClosing(true)}} onClose={()=>{setClosing(false);setSelected(null)}}>
 {node&&<><button autoFocus aria-label="Close achievement" onClick={()=>setClosing(true)}>×</button><small>{node.name}</small><h3 id="im-detail-title">{node.title}</h3><strong>{node.value?.toLocaleString('en-IN')}{node.unit}</strong><p>{node.description}</p>
 {selected===0&&<p>💎 Diamond Badge · 🔥 365+ day coding streak</p>}
 {selected===1&&<ul className="im-stars">{['Java','Python','SQL'].map(s=><li key={s}>{s} <span aria-label="4 stars">★★★★</span></li>)}</ul>}
 {selected===2&&<small>Self-reported follower milestone</small>}
 {selected===3&&<p className="im-rank">♛　Rank 195</p>}
 {selected===4&&<><h4>DOCERE — Frontend Contributor</h4><GitActivity/></>}
 {node.href&&<a className="im-profile" href={node.href} target="_blank" rel="noreferrer">{selected===2?'Explore My Network':'View '+node.name+' profile'} ↗</a>}</>}
 </dialog></section>
}
