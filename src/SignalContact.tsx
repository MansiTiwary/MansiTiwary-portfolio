import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState } from 'react';
import { github, linkedinProfile } from './PortfolioDetails';
import './signal-contact.css';
import { SignalForm } from './SignalForm';

const email='mansikumari117@gmail.com';

const services=[
  {name:'GitHub',href:github,action:'Explore GitHub ↗',description:'Explore my projects, code, and open-source contributions.'},
  {name:'LinkedIn',href:linkedinProfile,action:'Connect on LinkedIn ↗',description:'Connect with me and follow my professional journey.'},
  {name:'Email',href:'mailto:'+email,action:'Send an Email',description:'Reach out for collaborations, professional opportunities, and technical discussions.'}
];
function Logo({name}:{name:string}){
  if(name==='GitHub')return <img alt="" src={publicAsset('/skill-icons/github.svg')}/>;
  if(name==='LinkedIn')return <b className="sig-in" aria-hidden="true">in</b>;
  return <svg aria-hidden="true" viewBox="0 0 32 24"><path fill="#4285f4" d="M0 2h6v22H0z"/><path fill="#34a853" d="M26 2h6v22h-6z"/><path fill="#ea4335" d="M0 0h4l12 9L28 0h4v7L16 19 0 7z"/></svg>;
}
export function ContactForm(){
  const root=useRef<HTMLDivElement>(null);const [copied,setCopied]=useState('');
  useEffect(()=>{const io=new IntersectionObserver(([e])=>root.current?.classList.toggle('sig-visible',e.isIntersecting));io.observe(root.current!);return()=>io.disconnect()},[]);
  useEffect(()=>{if(copied){const id=setTimeout(()=>setCopied(''),3500);return()=>clearTimeout(id)}},[copied]);
  return <div ref={root} className="signal"><header><small>THE NEXT CHAPTER</small><h2 id="signal-title">Let's Connect &amp; Create</h2><p>Great ideas begin with a conversation. Let's connect, collaborate, and build something meaningful.</p></header>
  <div className="sig-columns"><div className="sig-socials">{services.map(s=><article key={s.name} data-service={s.name} onPointerMove={e=>{if(e.pointerType==='mouse'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*5+'deg')}}} onPointerLeave={e=>e.currentTarget.style.removeProperty('--tilt')}><span className="sig-logo"><Logo name={s.name}/></span><div><h3>{s.name}</h3><p>{s.description}</p>{s.name==='Email'&&<p className="sig-address">{email}</p>}<a href={s.href}>{s.action}</a>{s.name==='Email'&&<button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(email);setCopied('Email copied ✓')}catch{setCopied('Select the email address above to copy it.')}}}>Copy Email Address</button>}<span role="status">{s.name==='Email'?copied:''}</span></div></article>)}</div><SignalForm/></div>
  <div className="sig-ending"><svg aria-hidden="true" viewBox="0 0 180 32"><path d="m3 25 38-17 38 13 42-18 54 21"/>{[[3,25],[41,8],[79,21],[121,3],[175,24]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2"/>)}</svg><p>Every great journey begins with curiosity.</p><strong>Made by Mansi Tiwary</strong></div></div>
}
export function SignalFooter(){
  return <><div><span className="sig-signature">Mansi Tiwary</span><p><strong>Designed &amp; Developed by Mansi Tiwary</strong><br/>Built with curiosity, creativity and code.</p><small>© {new Date().getFullYear()} Mansi Tiwary. All rights reserved.</small></div><div className="sig-footer-links">{services.map(s=><a key={s.name} href={s.href} aria-label={s.name}><Logo name={s.name}/></a>)}</div><a className="sig-orbit" href="#home" onClick={e=>{const home=document.getElementById('home');if(home){e.preventDefault();home.tabIndex=-1;home.focus({preventScroll:true});history.replaceState(null,'','#home');home.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}}><span aria-hidden="true">🚀</span> RETURN TO ORBIT ↑</a></>
}

