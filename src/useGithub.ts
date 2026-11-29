import { useCallback, useEffect, useRef, useState } from 'react';

interface Profile {login:string;name:string|null;bio:string|null;avatar_url:string;public_repos:number;followers:number;following:number}
interface Repo {id:number;name:string;html_url:string;description:string|null;language:string|null;stargazers_count:number;forks_count:number;updated_at:string}
interface Activity {id:string;type:string;created_at:string;repo:{name:string}}
interface Snapshot {profile:Profile;repos:Repo[];events:Activity[]|null;time:number}
const key='network.github.MansiTiwary.v1',ttl=30*60*1000;
function readCache():Snapshot|null {
  try {const s=JSON.parse(localStorage.getItem(key)||'null');return s?.profile?.login==='MansiTiwary'&&Array.isArray(s.repos)&&Number.isFinite(s.time)?s:null} catch{return null}
}
export function useGithub(){
  const [data,setData]=useState(readCache),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const latest=useRef(data),pending=useRef<AbortController|null>(null),retry=useRef(0);
  const refresh=useCallback(async(force=false)=>{
    if(pending.current||(!force&&latest.current&&Date.now()-latest.current.time<ttl))return;
    if(Date.now()<retry.current){setMessage('GitHub requests can resume at '+new Date(retry.current).toLocaleTimeString()+'.');return}
    const controller=new AbortController();pending.current=controller;setBusy(true);setMessage('');
    async function request(path:string){
      const res=await fetch('https://api.github.com/users/MansiTiwary'+path,{signal:controller.signal,headers:{Accept:'application/vnd.github+json'}});
      if(!res.ok){
        if([403,429].includes(res.status)){retry.current=Math.max(Date.now()+60000,Number(res.headers.get('x-ratelimit-reset'))*1000,Date.now()+Number(res.headers.get('retry-after'))*1000);throw Error('GitHub request limit reached. Try again after '+new Date(retry.current).toLocaleTimeString()+'.')}
        throw Error('GitHub is temporarily unavailable.');
      }
      return res.json();
    }
    try {
      const profile:Profile=await request('');
      const repos:Repo[]=[];let page=1;
      for(;;){const batch:Repo[]=await request('/repos?type=owner&sort=updated&per_page=100&page='+page++);repos.push(...batch);if(batch.length<100)break}
      let events:Activity[]|null=null;
      try{events=await request('/events/public?per_page=5')}catch{if(controller.signal.aborted)return}
      const snapshot={profile,repos,events,time:Date.now()};latest.current=snapshot;setData(snapshot);
      try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{/* Private browsing and storage quotas can disable caching. */}
    }catch(error){if(!controller.signal.aborted)setMessage(error instanceof TypeError?'Could not connect to GitHub.':String((error as Error).message))}
    finally{if(pending.current===controller){pending.current=null;setBusy(false)}}
  },[]);
  useEffect(()=>{refresh();const id=setInterval(()=>{if(!document.hidden)refresh()},60000);return ()=>{clearInterval(id);pending.current?.abort();pending.current=null}},[refresh]);
  return {data,busy,message,refresh};
}
