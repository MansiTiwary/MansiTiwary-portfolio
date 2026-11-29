import { useEffect, useRef } from 'react';
import { publicAsset } from './publicAsset';
import './cube.css';

export function PortfolioCube() {
  const host=useRef<HTMLButtonElement>(null),surface=useRef<HTMLCanvasElement>(null);
  const burst=useRef<()=>void>(()=>{});
  useEffect(()=>{
    const button=host.current!,canvas=surface.current!;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let scene:ReturnType<typeof import('./cubeScene')['createCube']>|undefined;
    let separated=false;
    let dead=false,visible=false,loading=false,frame=0,last=0,time=0,elapsed=Infinity;
    function draw(now:number){
      frame=0;if(!scene||!visible||document.hidden)return;
      const dt=last?Math.min((now-last)/1000,.08):0;last=now;
      time+=dt;elapsed+=dt;
      scene.draw(media.matches?0:time,media.matches?Number(separated):elapsed<2.6?Math.sin(Math.PI*elapsed/2.6)**2:0,media.matches);
      if(!media.matches)frame=requestAnimationFrame(draw);
    }
    function wake(){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(draw)}
    function resize(){scene?.resize(canvas.clientWidth||1,canvas.clientHeight||1);wake()}
    const observer=new IntersectionObserver(async ([entry])=>{
      visible=entry.isIntersecting;
      if(visible&&!scene&&!loading){
        loading=true;
        try{const module=await import('./cubeScene');if(dead)return;scene=module.createCube(canvas);resize();button.dataset.ready='true'}
        catch{button.disabled=true}
      }
      if(!dead)wake();
    },{rootMargin:'100px'});
    function move(e:PointerEvent){if(!scene)return;const b=canvas.getBoundingClientRect();
      scene.pointer.set(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height);if(media.matches)wake()}
    function leave(){scene?.pointer.set(9,9);if(media.matches)wake()}
    burst.current=()=>{separated=!separated;elapsed=0;wake()};
    const size=new ResizeObserver(resize);size.observe(button);observer.observe(button);
    button.addEventListener('pointermove',move);button.addEventListener('pointerleave',leave);
    media.addEventListener('change',wake);document.addEventListener('visibilitychange',wake);
    return ()=>{dead=true;size.disconnect();observer.disconnect();cancelAnimationFrame(frame);scene?.dispose();
      media.removeEventListener('change',wake);document.removeEventListener('visibilitychange',wake);
      button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave)};
  },[]);
  return <button className="portfolio-cube" ref={host} onClick={()=>burst.current()} aria-label="Scatter and reassemble the cube" title="Scatter and reassemble">
    <img src={publicAsset('assets/cube-still.png')} alt="" loading="lazy"/><canvas ref={surface} aria-hidden="true"/>
  </button>;
}

