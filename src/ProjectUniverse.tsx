import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import data from './reference-portfolio.json';
import './project-universe.css';

const projects=data.projects;
type Project=typeof projects[number];
type Shot=[string,string];
interface Exhibit {domain:string;summary:string;color:string;images:Shot[];layers:string[][];notes:Record<string,string>;symbol:string}
const exhibits:Record<string,Exhibit>={
 'AI Travel Booking System':{domain:'Generative AI & Multi-Agent Systems',summary:'Specialized AI agents coordinate flights, hotels and itineraries to build a personalized travel plan.',color:'#8de7ff',images:[['travel.png','Travel planning homepage']],layers:[['Supervisor'],['Flight','Hotel','Itinerary'],['Final']],notes:{Supervisor:'Interprets the request and assigns work to specialist agents.',Flight:'Finds flight options for the requested journey.',Hotel:'Finds accommodation for the destination.',Itinerary:'Organizes activities into a travel itinerary.',Final:'Combines the specialist outputs into a complete travel plan.'},symbol:'✈'},
 'GenAI Campus ERP Assistant':{domain:'Generative AI & RAG',summary:'A conversational campus assistant retrieves policy documents and queries live academic records.',color:'#c3b1ff',images:[['campus.png','Campus ERP assistant homepage']],layers:[['Streamlit'],['Gemini'],['Function calling → FastAPI → MySQL','RAG → ChromaDB']],notes:{Streamlit:'The conversational frontend receives campus questions.',Gemini:'Routes the request by intent.','Function calling → FastAPI → MySQL':'Structured questions use backend services to query academic records.','RAG → ChromaDB':'Policy questions retrieve passages from the vector store.'},symbol:'⌘'},
 'Career Bridge':{domain:'Full-Stack Development',summary:'A placement platform connects students, recruiters and administrators through role-based workflows.',color:'#84daca',images:[['career.png','Project overview illustration from the Career Bridge README']],layers:[['Student','Company','Administrator'],['Flask + Jinja2'],['SQLite']],notes:{Student:'Browse drives and apply.',Company:'Post jobs and review applications.',Administrator:'Manage company approvals and placement drives.'},symbol:'⌬'},
 'Civic Lens':{domain:'Artificial Intelligence & Machine Learning',summary:'A multilingual civic complaint platform classifies reports and routes them to the appropriate department.',color:'#89edc4',images:[],layers:[['Citizen report'],['Preprocessing','TF-IDF'],['NLP classification'],['Department routing']],notes:{'Citizen report':'Receives multilingual complaints.','Preprocessing':'Prepares complaint text for classification.','TF-IDF':'Represents terms as numerical features.','NLP classification':'Predicts a complaint category.','Department routing':'Directs the classified complaint to its department.'},symbol:'⌖'},
 'Mobile Sales Dashboard':{domain:'Data Science & Business Intelligence',summary:'An interactive Power BI report brings sales measures, relational data and dynamic filters into one view.',color:'#f5d18a',images:[['sales.png','Mobile sales overview in Power BI'],['model.png','Relationships in the Power BI data model'],['table.png','Source table view in Power BI']],layers:[['Fact and dimension tables'],['DAX measures'],['Power BI report']],notes:{},symbol:'▥'},
 'Student Performance Analytical System':{domain:'Java & Object-Oriented Programming',summary:'A Java application organizes students, subjects and marks for academic performance analysis.',color:'#dfa7ff',images:[],layers:[['Students','Subjects','Marks'],['Java classes & collections'],['Performance analysis']],notes:{},symbol:'☕'}
};
const categories=['All',...new Set(projects.map(p=>p.category))];
const icons:Record<string,string>={Java:'java',Python:'python',LangGraph:'langgraph',LangChain:'langchain',PostgreSQL:'postgresql',MySQL:'mysql',SQLite:'sqlite','Power BI':'powerbi','Google Gemini':'googlegemini'};
function useSwipe(move:(n:number)=>void){
 const start=useRef<[number,number]|null>(null);
 return {onTouchStart:(e:TouchEvent)=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]},onTouchEnd:(e:TouchEvent)=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];start.current=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)}};
}
function Constellation({project}:{project:Project}){
 const paths:Record<string,string>={
  'AI Travel Booking System':'M14 28a19 19 0 1 0 38 0a19 19 0 1 0-38 0m19-19c-12 8-12 30 0 38 12-8 12-30 0-38M14 28h38M7 39Q34 6 61 16',
  'GenAI Campus ERP Assistant':'M7 21 32 8l25 13-25 13zM16 27v11q16 12 32 0V27m8-5v17',
  'Career Bridge':'M4 42h58M8 41V20m48 21V20M8 22q24 35 48 0M18 34v8m11-3v3m13-8v8',
  'Civic Lens':'M3 47h60M7 47V28h10v19m4 0V17h14v30m5 0V25h15v22M42 10a5 5 0 1 1 10 0q0 4-5 10-5-6-5-10z',
  'Mobile Sales Dashboard':'M5 48h56M10 44V32l6-4 6 3v13m3 0V22l6-4 6 3v23m3 0V12l6-4 6 3v33',
  'Student Performance Analytical System':'M4 12l10-5 10 5v12l-10 5-10-5zM4 12l10 5 10-5m-10 5v12m12-8 15 7m0-4 10-5 10 5v12l-10 5-10-5zM41 24l10 5 10-5m-10 5v12'
 };
 return <svg className="pu-constellation" viewBox="0 0 66 56" aria-hidden="true"><path d={paths[project.title]}/><circle r="1.8"><animateMotion dur="5s" repeatCount="indefinite" path="M7 39 Q34 6 61 16 Q35 52 7 39"/></circle></svg>;
}function Stack({project}:{project:Project}){return <ul className="pu-stack">{project.tech.map(t=><li key={t}>{icons[t]&&<img src={publicAsset('/skill-icons/'+icons[t]+'.svg')} alt=""/>}{t}</li>)}</ul>}
function Links({project}:{project:Project}){return <>{project.github_url&&<a href={project.github_url} target="_blank" rel="noreferrer">Source Code ↗</a>}{'demo_url' in project&&typeof project.demo_url==='string'&&<a href={project.demo_url}>Live Demo ↗</a>}</>}
function Blueprint({project}:{project:Project}){
 const visual=exhibits[project.title], [node,setNode]=useState(visual.layers[0][0]);
 return <div className="pu-blueprint"><small>ARCHITECTURE</small><div className="pu-flow">{visual.layers.map((row,i)=><div key={i}>{row.map(n=><button key={n} aria-pressed={node===n} onClick={()=>setNode(n)}>{n}</button>)}</div>)}</div><p aria-live="polite">{visual.notes[node]||project.architecture}</p></div>
}
function Gallery({project}:{project:Project}){
 const shots=exhibits[project.title].images,[pos,setPos]=useState(0),zoom=useRef<HTMLDialogElement>(null);
 const move=(n:number)=>setPos(i=>(i+n+shots.length)%shots.length);
 const swipe=useSwipe(move);
 const [file,caption]=shots[pos];
 function controls(){return shots.length>1&&<div className="pu-gallery-controls"><button aria-label="Previous image" onClick={()=>move(-1)}>←</button>{shots.map(([f,c],i)=><button aria-label={c} aria-pressed={pos===i} key={f} onClick={()=>setPos(i)}><img src={publicAsset('/project-media/'+f)} alt="" loading="lazy"/></button>)}<button aria-label="Next image" onClick={()=>move(1)}>→</button></div>}
 return <div className="pu-gallery" onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();move(e.key==='ArrowRight'?1:-1)}}}>
 <figure><figcaption><i aria-hidden="true">● ● ●</i>{caption}</figcaption><button {...swipe} aria-label={'Enlarge '+caption} onClick={()=>zoom.current?.showModal()}><img key={file} src={publicAsset('/project-media/'+file)} alt={caption} loading="lazy"/></button></figure>{controls()}
 <dialog className="pu-zoom" ref={zoom}><button className="pu-close" aria-label="Close image" onClick={()=>zoom.current?.close()}>×</button><figure {...swipe}><img src={publicAsset('/project-media/'+file)} alt={caption}/><figcaption>{caption}</figcaption></figure>{controls()}<a href={project.github_url}>Image source · project README ↗</a></dialog></div>
}
export function ProjectCards(){
 const [filter,setFilter]=useState('All'),[index,setIndex]=useState(0),[open,setOpen]=useState(false);
 const pool=projects.filter(p=>filter==='All'||filter===p.category),p=pool[index],v=exhibits[p.title];
 const modal=useRef<HTMLDialogElement>(null),root=useRef<HTMLDivElement>(null);
 const move=(n:number)=>setIndex(i=>(i+n+pool.length)%pool.length);
 const swipe=useSwipe(move);
 useEffect(()=>{const io=new IntersectionObserver(([e])=>root.current?.classList.toggle('pu-visible',e.isIntersecting));io.observe(root.current!);return()=>io.disconnect()},[]);
 useEffect(()=>{if(open)modal.current?.showModal()},[open]);
 return <div ref={root} className="pu" style={{'--project-color':v.color} as CSSProperties}>
 <header><small>THE PROJECT UNIVERSE</small><h2 id="project-title">FROM IDEAS TO IMPACT</h2><p>Transforming concepts into intelligent systems, meaningful experiences, and real-world solutions.</p></header>
 <nav aria-label="Project categories">{categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>{setFilter(c);setIndex(0)}}>{c} <sup>{c==='All'?projects.length:projects.filter(x=>x.category===c).length}</sup></button>)}</nav>
 <article key={p.title} className="pu-feature" onPointerMove={e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-b.left)/b.width-.5)*2+'deg')}} onPointerLeave={e=>e.currentTarget.style.removeProperty('--tilt')}>
 <div className="pu-visual">{v.images.length&&p.title!=='Career Bridge'?<Gallery project={p}/>:<Blueprint project={p}/>}</div>
 <div className="pu-copy" {...swipe}><Constellation project={p}/><small>{v.domain}</small><h3>{p.title}</h3><p>{v.summary}</p><Stack project={p}/><div className="pu-actions"><button onClick={()=>setOpen(true)}>View Case Study</button><Links project={p}/></div></div></article>
 <div className="pu-rail" {...swipe}>{pool.length>1&&<button aria-label="Previous project" onClick={()=>move(-1)}>←</button>}{pool.map((item,i)=><button aria-pressed={index===i} key={item.title} onClick={()=>setIndex(i)}>{exhibits[item.title].images.length?<img loading="lazy" src={publicAsset('/project-media/'+exhibits[item.title].images[0][0])} alt=""/>:<i>{exhibits[item.title].symbol}</i>}{item.title}</button>)}{pool.length>1&&<button aria-label="Next project" onClick={()=>move(1)}>→</button>}</div>
 <dialog className="pu-study" ref={modal} aria-labelledby="pu-study-title" onClose={e=>{if(e.target===modal.current)setOpen(false)}}>{open&&<><button autoFocus className="pu-close" aria-label="Close case study" onClick={()=>modal.current?.close()}>×</button><small>{v.domain}</small><h3 id="pu-study-title">{p.title}</h3><p>{p.solution}</p>{v.images.length>0&&<Gallery project={p}/>}<h4>Problem</h4><p>{p.problem}</p><h4>Architecture</h4><p>{p.architecture}</p><Blueprint project={p}/><h4>My contribution</h4><p>{p.contribution}</p>{[['Features',p.features],['Impact',p.impact]].map(([label,values])=><section key={String(label)}><h4>{label}</h4><ul>{(values as string[]).map(x=><li key={x}>{x}</li>)}</ul></section>)}<h4>Technology stack</h4><Stack project={p}/><div className="pu-actions"><Links project={p}/></div></>}</dialog></div>
}

