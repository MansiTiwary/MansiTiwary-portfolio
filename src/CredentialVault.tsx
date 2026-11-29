import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import data from './reference-portfolio.json';
import './credential-vault.css';

const records = data.achievements;
type RecordItem = typeof records[number];
const domains = [
  ['Cloud Computing','cloud','#8fe7ff'],
  ['AI & Generative AI','neural','#c8a5ff'],
  ['SAP & Enterprise Technologies','circuit','#92baff'],
  ['Data Science & Analytics','chart','#85e6bb'],
  ['Programming & Development','code','#ada9ff'],
  ['Coding Achievements','trophy','#ffce76'],
  ['Leadership','people','#ebc38d']
].map(([name,icon,color])=>({name,icon,color,items:records.filter(r=>r.domain===name)}));const providers: Record<string, [string,string,string?]> = {
  Microsoft: ['#65caff','cloud','azure'], SAP: ['#93bfff','circuit','sap'],
  GitHub: ['#c4a7ff','branch','github'], ServiceNow: ['#88ddaa','branch','servicenow'],
  Oracle: ['#ff9988','cloud'], NPTEL: ['#eed398','seal'], 'IIT Madras': ['#efa2ad','chart'],
  Google: ['#ffce69','trophy','googlecloud'], 'AWS Training & Certification': ['#ffbf76','cloud'],
  'IISc Bangalore': ['#9ad7c5','seal'], HackerRank: ['#85dbab','circuit'],
  CodeChef: ['#dcb395','branch'], 'Technocrats Institute of Technology': ['#a7c3ea','seal']
};
const engraving: Record<string,string> = {
  neural:'M8 13l32 17L10 49m0-36 34-4 28 21-32 0 5 21 27-21M8 13l2 36 35 2M40 30l4-21',
  people:'M34 13a6 6 0 1 0 12 0a6 6 0 1 0-12 0m-5 22q11-28 22 0zM8 35a5 5 0 1 0 10 0a5 5 0 1 0-10 0m-4 17q9-22 18 0zm58-17a5 5 0 1 0 10 0a5 5 0 1 0-10 0m-4 17q9-22 18 0zM22 34l8-8m20 0 8 8',
  code:'M24 17 9 30l15 13m32-26 15 13-15 13M46 10 34 50',
  cloud:'M3 34h20c-5-9 3-16 10-13 4-16 29-16 31 1 11-2 17 12 5 16H36m8 0v10h20m-13-10v6h24',
  circuit:'M0 38h22l12-12h38M0 44h25l12-12h42M12 20h18l10-10h27',
  branch:'M10 43h20q15 0 15-16V9m-15 34q28 0 28-15t15-14M7 49h70',
  seal:'M20 28a18 18 0 1 0 36 0a18 18 0 1 0-36 0m5 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0m4 16-5 12 10-5 5 5 4-11',
  chart:'M7 49h66M15 43V31h8v12m8 0V21h8v22m8 0V12h8v31m8 0V5h8v38',
  trophy:'M24 11h33l-4 18q-12 19-25 0zM24 15H13q1 18 16 18m28-18h10q0 18-15 18M40 38v10m-10 3h20'
};
function theme(r:RecordItem) {
  const [color,art,logo]=providers[r.organization] ?? ['hsl('+Array.from(r.organization).reduce((sum,c)=>sum+c.charCodeAt(0),0)%360+' 65% 76%)','seal'];
  return {color:r.organization==='NPTEL'&&r.title.includes('Silver')?'#d1dbe9':color,art,logo};
}
function Details({record:r,expanded=false}:{record:RecordItem;expanded?:boolean}){
  const {art,logo}=theme(r);
  const url=r.verify_url ?? ('certificate_url' in r ? String(r.certificate_url || '') : '');
  const Heading=expanded?'h3':'h4';
  return <>
    <div className="cv-art" aria-hidden="true"><span>{logo?<img alt="" src={publicAsset('/skill-icons/'+logo+'.svg')}/>:r.organization.split(/\s+/).map(w=>w[0]).join('').slice(0,3)}</span>
      {expanded && <svg viewBox="0 0 80 60"><path d={engraving[art]}/></svg>}</div>
    <div className="cv-meta"><span>{r.organization}</span><time>{r.date_label}</time></div>
    <Heading id={expanded?'cv-inspected':undefined}>{r.title}</Heading>
    {expanded && r.description && <p>{r.description}</p>}
    {expanded && <footer><span className="cv-badge">{r.category}</span>
    {url && <a href={url} target="_blank" rel="noopener noreferrer">Verify Credential <b aria-hidden="true">↗</b></a>}</footer>}
  </>;
}
function light(e:PointerEvent<HTMLElement>){
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const el=e.currentTarget,rect=el.getBoundingClientRect();
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
  el.style.setProperty('--rx',(0.5-y)*6+'deg');el.style.setProperty('--ry',(x-.5)*8+'deg');
  el.style.setProperty('--light',x*100+'%');
}
function Tile({record,index,inspect}:{record:RecordItem;index:number;inspect:()=>void}){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{ref.current?.classList.toggle('cv-on',entry.isIntersecting)});
    observer.observe(ref.current!);return ()=>observer.disconnect();
  },[]);
  return <article ref={ref} className="cv-tile" style={{'--metal':theme(record).color,'--lag':(index%3)*55+'ms'} as CSSProperties}
    onPointerMove={light} onPointerLeave={e=>{for(const key of ['--rx','--ry','--light'])e.currentTarget.style.removeProperty(key)}}>
    <Details record={record}/><button className="cv-view" aria-label={'View Credential: '+record.title} onClick={inspect}>View Credential <span aria-hidden="true">↗</span></button>
  </article>;
}
export function CredentialVault(){
  const [domain,setDomain]=useState(()=>domains.findIndex(d=>d.items.length)),[page,setPage]=useState(0),[selected,setSelected]=useState<RecordItem|null>(null);
  const section=useRef<HTMLElement>(null),dialog=useRef<HTMLDialogElement>(null);
  const [progress,setProgress]=useState(1);
  useEffect(()=>{
    let frame=0,started=false;
    const observer=new IntersectionObserver(([e])=>{
      section.current?.classList.toggle('cv-visible',e.isIntersecting);
      if(!e.isIntersecting){cancelAnimationFrame(frame);setProgress(1);return}
      if(started||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      started=true;const start=performance.now();function tick(now:number){const t=Math.min(1,(now-start)/650);setProgress(t);if(t<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick);
    });observer.observe(section.current!);return()=>{observer.disconnect();cancelAnimationFrame(frame)};
  },[]);
  useEffect(()=>{if(selected)dialog.current?.showModal()},[selected]);
  const grid=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState(1);
  useEffect(()=>{
    const observer=new ResizeObserver(([entry])=>{
      const width=entry.contentRect.width;
      setSize(width<520?1:width<840?2:3);
    });
    observer.observe(grid.current!);
    return ()=>observer.disconnect();
  },[]);
  const current=domains[domain];
  const pages=Math.ceil(current.items.length/size);
  const shown=Math.min(page,pages-1);
  const start=shown*size;
  const stats:[string,number][]=[
    ['Certifications',records.filter(r=>r.category==='Certification').length],
    ['Organizations',new Set(records.map(r=>r.organization)).size],
    ...['Coding','Leadership'].map((k):[string,number]=>[k,records.filter(r=>r.category===k).length])
  ];  return <section className="cv" ref={section} id="recognition" aria-labelledby="recognition-title">
    <header><small>PROFESSIONAL CREDENTIALS</small><h2 id="recognition-title" aria-label="THE CREDENTIAL VAULT">{Array.from('THE CREDENTIAL VAULT').map((c,i)=><span aria-hidden="true" key={i} style={{'--i':i} as CSSProperties}>{c===' '?'\u00a0':c}</span>)}</h2><p>Every certification represents a milestone in my journey of continuous learning and technical excellence.</p></header>
    <dl className="cv-stats">{stats.map(([k,n])=><div key={k}><dt>{k}</dt><dd>{Math.round(progress*n)}</dd></div>)}</dl>
    <div className="cv-domains" role="group" aria-label="Credential domains">
      {domains.map((d,i)=><button key={d.name} aria-pressed={domain===i} aria-controls="cv-collection" style={{'--accent':d.color} as CSSProperties} onClick={()=>{setDomain(i);setPage(0)}}>
        <svg aria-hidden="true" viewBox="0 0 80 60"><path d={engraving[d.icon]}/></svg>
        <span>{d.name}</span><b>{d.items.length}</b>
      </button>)}
    </div>
    <div ref={grid} id="cv-collection" className="cv-collection" role="region" aria-label={current.name}>
      <div key={current.name} className="cv-opening">
        <div className="cv-shelf" key={shown}>{current.items.slice(start,start+size).map((r,i)=><Tile key={r.title} record={r} index={i} inspect={()=>setSelected(r)}/>)}</div>
      </div>
      {pages>1&&<div className="cv-pages"><button disabled={shown===0} aria-label="Previous credentials" onClick={()=>setPage(shown-1)}>←</button><span aria-live="polite">{start+1}–{Math.min(start+size,current.items.length)} of {current.items.length}</span><button disabled={shown===pages-1} aria-label="Next credentials" onClick={()=>setPage(shown+1)}>→</button></div>}
    </div>    <dialog className="cv-dialog" ref={dialog} aria-labelledby="cv-inspected" onClose={()=>setSelected(null)} style={{'--metal':selected?theme(selected).color:undefined} as CSSProperties}>
      <button autoFocus className="cv-close" onClick={()=>dialog.current?.close()} aria-label="Close credential inspection">×</button>{selected&&<Details record={selected} expanded/>}
    </dialog>
  </section>;
}

