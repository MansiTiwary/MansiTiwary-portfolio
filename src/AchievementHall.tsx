import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './honours.css';

const awards = [
  ['Competitive Programming','CodeChef','2000+','Coding problems solved through consistent competitive programming and problem-solving practice.','Diamond Badge','#a9bbff'],
  ['Coding Consistency','CodeChef','365+ Days','Maintained a continuous coding streak, demonstrating consistency, discipline, and dedication.','Coding Streak','#ffaf58'],
  ['Open Source Contribution','DOCERE','Frontend Open Source Contributor','Enhanced frontend components and improved user experience through collaborative open-source development on GitHub.','Open Source Contributor','#88dced'],
  ['SQL Problem Solving','HackerRank','4-Star SQL','Achieved a 4-star rating in SQL on HackerRank through database querying and problem-solving practice.','HackerRank 4-Star','#82edbb'],
  ['Object-Oriented Programming','NPTEL','Elite + Silver','Earned the Elite + Silver certification in Fundamentals of Object-Oriented Programming.','Fundamentals of Object-Oriented Programming','#dce4f2'],
  ['Python for Data Science','NPTEL','Elite Certification','Achieved Elite certification in Python for Data Science, strengthening my understanding of Python and data science fundamentals.','Python for Data Science','#91c9ff'],
  ['Google Cloud Arcade','Google Cloud','LEGEND TIER','Achieved Legend status and secured Rank 195 in Google Cloud Arcade Season 2.','Highest Achievement Tier','#ffcf70']
];
const icons=['💎','🔥','⑂','★★★★','🥈','📜','🏆'];
const logos=['','','github','','','python','googlecloud'];

function Counter({target,reduced}:{target:number;reduced:boolean}){
  const [value,setValue]=useState(0);
  useEffect(()=>{
    if(reduced)return;
    const start=performance.now();let frame=0;
    function step(now:number){const t=Math.min(1,(now-start)/850);setValue(Math.round(target*(1-(1-t)**3)));if(t<1)frame=requestAnimationFrame(step)}
    frame=requestAnimationFrame(step);return ()=>cancelAnimationFrame(frame);
  },[target,reduced]);
  return <>{reduced?target:value}</>;
}

export function AchievementHall(){
  const [index,select]=useState(0),[paused,pause]=useState(false),[hover,setHover]=useState(false);
  const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(true);
  const root=useRef<HTMLElement>(null),touch=useRef<[number,number]|null>(null);
  const [name,platform,highlight,description,badge,color]=awards[index];
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)'); const sync=()=>setReduced(motion.matches);
    sync();motion.addEventListener('change',sync);
    const io=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));io.observe(root.current!);
    return ()=>{io.disconnect();motion.removeEventListener('change',sync)};
  },[]);
  useEffect(()=>{
    if(!visible||paused||hover||reduced)return;
    const timer=setInterval(()=>select(i=>(i+1)%awards.length),6500);return ()=>clearInterval(timer);
  },[visible,paused,hover,reduced]);
  function choose(i:number){pause(true);select((i+awards.length)%awards.length)}
  return <section ref={root} className="hall" data-visible={visible} aria-labelledby="hall-title" style={{'--award':color} as CSSProperties}
    onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>pause(true)}
    onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.closest<HTMLElement>('.honours-landscape')?.style.setProperty('--drift',((e.clientX-r.left)/r.width-.5)*14+'px')}}
    onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(index+(e.key==='ArrowRight'?1:-1))}}}>
    <header><small>EXTRA-CURRICULAR ACTIVITIES &amp; ACHIEVEMENTS</small><h2 id="hall-title">BEYOND THE CLASSROOM</h2><p>Turning curiosity into consistency, learning into achievements, and passion into impact.</p></header>
    <div className="hall-stage" onTouchStart={e=>{pause(true);touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current[0],dy=e.changedTouches[0].clientY-touch.current[1];if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))choose(index+(dx<0?1:-1));touch.current=null}}>
      <article key={index} className="hall-award" data-index={index}>
        <div className="hall-relic" aria-hidden="true"><i>{icons[index]}</i>
        {logos[index]?<img alt="" src={publicAsset('/skill-icons/'+logos[index]+'.svg')}/>:<b>{index===3?'H':platform}</b>}
        {index===6 && <em>♛</em>}</div>
        <div><small>{platform}　/　{String(index+1).padStart(2,'0')} OF 07</small><h3>{name}</h3>
        <strong className="hall-highlight">{index===0||index===1?<><Counter target={index===0?2000:365} reduced={reduced}/>{index===0?'+':'+ Days'}</>:highlight}</strong>
        {index===6 && <strong className="hall-rank">Rank <Counter target={195} reduced={reduced}/></strong>}
        <p>{description}</p><span className="hall-badge">{badge}</span></div>
      </article>
    </div>
    <nav aria-label="Choose an achievement"><button aria-label="Previous achievement" onClick={()=>choose(index-1)}>←</button>
    {awards.map(([title],i)=><button key={title} title={title} aria-label={title} aria-pressed={index===i} onClick={()=>choose(i)}>{String(i+1).padStart(2,'0')}</button>)}
    <button aria-label="Next achievement" onClick={()=>choose(index+1)}>→</button>
    {!reduced && <button aria-label={paused?'Resume automatic transitions':'Pause automatic transitions'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button>}</nav>
    <dl>{[['2000+','Coding Problems'],['365+','Coding Streak Days'],['195','Google Arcade Rank'],['Legend','Google Arcade Tier']].map(([v,k])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </section>
}
