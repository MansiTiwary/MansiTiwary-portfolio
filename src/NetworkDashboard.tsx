import { PortfolioCube } from './PortfolioCube';
import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState } from 'react';
import portfolio from './reference-portfolio.json';
import { linkedInPosts } from './linkedin-posts';
import { useGithub } from './useGithub';
import { github, linkedinProfile } from './PortfolioDetails';
import './digital-network.css';

const date=(value:string|number)=>new Date(value).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});
const posts=linkedInPosts.filter(p=>/^https:\/\/www\.linkedin\.com\/embed\/feed\/update\/urn:li:(share|ugcPost|activity):\d+\/?$/.test(p.embedUrl)&&Number.isFinite(Date.parse(p.publishedAt))).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)).slice(0,5);
function Feed(){
  const [page,setPage]=useState(0),[hover,setHover]=useState(false),[manual,setManual]=useState(false);
  useEffect(()=>{
    if(posts.length<2||hover||manual||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const id=setInterval(()=>setPage(p=>(p+1)%posts.length),9000);return()=>clearInterval(id);
  },[hover,manual]);
  const post=posts[page];
  return <section className="net-feed" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>setManual(true)}>
    <h4>From My Professional Feed</h4>{post?<><small>Curated LinkedIn embeds</small><article key={post.embedUrl}><time>{date(post.publishedAt)}</time>
    {Date.now()>=Date.parse(post.publishedAt)&&Date.now()-Date.parse(post.publishedAt)<14*86400000&&<b className="net-new">NEW UPDATE</b>}
    {post.preview&&<p>{post.preview}</p>}{post.imageUrl&&<img src={post.imageUrl} alt="" loading="lazy"/>}
    <iframe src={post.embedUrl} title={'LinkedIn post from '+date(post.publishedAt)} loading="lazy" allowFullScreen/>
    <a href={post.postUrl||post.embedUrl.replace('/embed/','/')} target="_blank" rel="noreferrer">Read Full Post ↗</a></article>
    {posts.length>1&&<div>{['Previous','Next'].map((label,i)=><button key={label} onClick={()=>{setManual(true);setPage((page+(i?1:-1)+posts.length)%posts.length)}}>{label}</button>)}</div>}</>:<p>My recent posts are available on <a href={linkedinProfile+'recent-activity/all/'}>LinkedIn ↗</a>.</p>}</section>;
}
function NetworkArt(){
  return <div className="net-art" aria-hidden="true"><img className="net-explorer" src={publicAsset('/landing-pages/aura-2026-11-24/916db4b2fdb4de4190ba6e3f.webp')} alt="" loading="lazy"/>
    <svg viewBox="0 0 300 240"><g fill="none" stroke="currentColor"><ellipse cx="158" cy="115" rx="122" ry="49" transform="rotate(-23 158 115)"/><path d="M30 132 57 90 117 115 195 67 247 83 278 49M117 115l36 52 75 5 33 25"/></g>{[[30,132],[57,90],[117,115],[195,67],[247,83],[153,167],[228,172]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3" fill="currentColor"/>)}</svg>
    <span className="net-node"><img src={publicAsset('/skill-icons/github.svg')} alt=""/></span><span className="net-node net-in">in</span></div>;
}
export function NetworkDashboard(){
  const [tab,setTab]=useState(0);const buttons=useRef<(HTMLButtonElement|null)[]>([]);const {data,busy,message,refresh}=useGithub();
  const langs:Record<string,number>={};for(const repo of data?.repos||[])if(repo.language)langs[repo.language]=(langs[repo.language]||0)+1;
  const total=Object.values(langs).reduce((a,b)=>a+b,0);
  return <div className="net" data-tab={tab} onPointerMove={e=>{if(e.pointerType==='mouse'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--shift',((e.clientX-r.left)/r.width-.5)*12+'px')}}}>
    <div className="net-intro"><header><small>OPEN SOURCE • PROFESSIONAL NETWORK</small><h2 id="network-title">My Digital Ecosystem</h2><p>Where I build, collaborate, share knowledge, and connect with the tech community.</p></header>
    <PortfolioCube/><NetworkArt/></div><div role="tablist" aria-label="Professional platforms" className="net-tabs">{['GitHub','LinkedIn'].map((name,i)=><button key={name} ref={el=>{buttons.current[i]=el}} role="tab" id={'platform-'+i} aria-selected={tab===i} tabIndex={tab===i?0:-1} aria-controls={'net-panel-'+i} onClick={()=>setTab(i)} onKeyDown={e=>{const next=e.key==='Home'?0:e.key==='End'?1:['ArrowRight','ArrowLeft'].includes(e.key)?1-i:null;if(next!==null){e.preventDefault();setTab(next);buttons.current[next]?.focus()}}}>{name.toUpperCase()}</button>)}</div>
    <section className="net-panel" id="net-panel-0" role="tabpanel" aria-labelledby="platform-0" hidden={tab!==0}>
    <div className="net-profile">{data&&<img src={data.profile.avatar_url} alt="GitHub profile"/>}<div><small>GITHUB</small><h3>{data?.profile.name||'MansiTiwary'}</h3><a href={github}>@{data?.profile.login||'MansiTiwary'}</a>{data?.profile.bio&&<p>{data.profile.bio}</p>}</div></div>
    <div className="net-controls"><a className="net-cta" href={github}>Explore My GitHub ↗</a><button disabled={busy} onClick={()=>refresh(true)}>{busy?'Syncing…':'Refresh GitHub'}</button></div>
    <div role="status">{message&&<p>{message} {data?'Showing the last successful sync.':''}</p>}{data&&<small>Last synced {new Date(data.time).toLocaleString()}</small>}</div>
    {busy&&!data&&<div className="net-skeleton" aria-label="Loading GitHub statistics"/>}
    {data&&<><dl className="net-stats">{[['Public repositories',data.profile.public_repos],['Followers',data.profile.followers],['Following',data.profile.following],['Repository stars',data.repos.reduce((s,r)=>s+r.stargazers_count,0)]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <h4>Languages by primary repository language</h4><div className="net-langs">{Object.entries(langs).sort((a,b)=>b[1]-a[1]).map(([l,n])=><div key={l}>{l} · {n}<meter min={0} max={total} value={n} aria-label={l}/></div>)}</div>
    <h4>Recently updated repositories</h4><div className="net-repos">{data.repos.slice(0,6).map(r=><article key={r.id}><h5>{r.name}</h5>{r.description&&<p>{r.description}</p>}<small>{[r.language,'★ '+r.stargazers_count,r.forks_count+' forks',date(r.updated_at)].filter(Boolean).join(' · ')}</small><a href={r.html_url}>View Repository ↗</a></article>)}</div>
    {data.events&&data.events.length>0&&<details><summary>Recent public GitHub activity</summary><ul>{data.events.map(e=><li key={e.id}>{date(e.created_at)} · {e.type.replace(/Event$/,'')} · <a href={'https://github.com/'+e.repo.name}>{e.repo.name}</a></li>)}</ul></details>}</>}
    <aside><small>OPEN SOURCE CONTRIBUTION</small><h4>DOCERE</h4><p>Contributed to frontend development and enhanced user experience through collaborative open-source development.</p></aside>
    <details><summary>Featured projects and repository links</summary><ul>{portfolio.github.repos.map(r=><li key={r.html_url}><a href={r.html_url}>{r.name} ↗</a></li>)}</ul></details></section>
    <section role="tabpanel" className="net-panel" id="net-panel-1" aria-labelledby="platform-1" hidden={tab!==1}><div className="net-profile"><img src={publicAsset('/mansi-tiwary.jpeg')} alt="Mansi Tiwary"/><div><small>PROFESSIONAL PROFILE</small><h3>Mansi Tiwary</h3><p>AI &amp; Data Science student at Technocrats Institute of Technology.</p></div></div>
    <a className="net-cta" href={linkedinProfile}>Connect With Me ↗</a><aside><h4>Career milestones</h4><p>Placement secured at KPIT as an AI/ML Engineer and at HCLTech as an SAP Consultant.</p><a href="#recognition">Explore my professional credentials ↗</a></aside>{tab===1&&<Feed/>}</section>
  </div>;
}

