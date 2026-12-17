"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data";
const tiles = [...projects.map(p=>({title:p.title,href:"/projects/"+p.slug,image:p.images[0]?"/media/"+p.images[0][0]+".webp":null})),...["BeatRoom","IPO-Review-Desk","PostWise-AI","Tune-Talent","Student-Registration-Form"].map(title=>({title:title.replaceAll("-"," "),href:"https://github.com/PratheekCH/"+title,image:null}))];
export function ProjectWorld(){
 const section=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),paused=useRef(false),drag=useRef({active:false,x:0,rotation:0});
 const [selected,setSelected]=useState(0),[isPaused,setPaused]=useState(false),[showProject,setShowProject]=useState(false);
 const reducedRef=useRef(false);
 useEffect(()=>{
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const update=()=>{reducedRef.current=media.matches;if(media.matches){setShowProject(true);return}const el=section.current;if(!el)return;const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-innerHeight)));setShowProject(progress>.12);setSelected(Math.min(tiles.length-1,Math.floor(Math.max(0,(progress-.18)/.82)*tiles.length)));};
  update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);media.addEventListener("change",update);
  return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);media.removeEventListener("change",update)};
 },[]);
 function move(step:number){const next=(selected+step+tiles.length)%tiles.length;setShowProject(true);setSelected(next);if(!reducedRef.current){const el=section.current!;const top=el.getBoundingClientRect().top+scrollY;window.scrollTo({top:top+(el.offsetHeight-innerHeight)*(.18+(next+.4)/tiles.length*.82),behavior:"instant"})}}
 useEffect(()=>{
  const el=canvas.current!,host=section.current!,ctx=el.getContext("2d");if(!ctx)return;
  const media=matchMedia("(prefers-reduced-motion: reduce)");let reduced=media.matches;
  let w=1,h=1,frame=0,angle=0,last=0,inView=true,destroyed=false;
  const portrait=new Image();portrait.src="/pratheek.jpg";
  const pictures=tiles.map((t,i)=>{const c=document.createElement("canvas");c.width=320;c.height=210;const g=c.getContext("2d")!;g.fillStyle=["#623d41","#40514a","#675540","#57465b"][i%4];g.fillRect(0,0,320,210);g.strokeStyle="#ffffff25";for(let x=0;x<320;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,210);g.stroke()}g.fillStyle="#f5eee1";g.font="bold 38px sans-serif";g.fillText(String(i+1).padStart(2,"0"),20,60);g.font="bold 19px sans-serif";t.title.split(" ").reduce((lines:string[],word)=>{const j=lines.length-1;if((lines[j]+word).length>22)lines.push(word+" ");else lines[j]+=word+" ";return lines},[""]).slice(0,3).forEach((line,j)=>g.fillText(line,20,126+j*25));if(t.image){const im=new Image();im.onload=()=>{if(!destroyed)g.drawImage(im,0,0,320,210)};im.src=t.image}return c});
  const resize=()=>{w=el.clientWidth;h=el.clientHeight;const d=Math.min(devicePixelRatio,2);el.width=w*d;el.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const io=new IntersectionObserver(([e])=>{inView=e.isIntersecting});io.observe(host);
  const change=()=>{reduced=media.matches};media.addEventListener("change",change);
  const count=320,cols=16,rows=20;
  const draw=(time:number)=>{
   frame=requestAnimationFrame(draw);const dt=Math.min((time-last)/1000,.04);last=time;if(!inView)return;
   const rect=host.getBoundingClientRect();const raw=Math.max(0,Math.min(1,-rect.top/Math.max(1,host.offsetHeight-innerHeight)));
   const t=reduced?1:Math.max(0,Math.min(1,(raw-.01)/.15));const blend=t*t*(3-2*t);
   if(!paused.current&&!drag.current.active&&!reduced)angle+=dt*.16;
   const rot=angle+drag.current.rotation+raw*1.4;
   ctx.clearRect(0,0,w,h);ctx.fillStyle="#121210";ctx.fillRect(0,0,w,h);
   for(let i=0;i<65;i++){ctx.fillStyle=`rgba(238,225,203,${.08+(i%3)*.05})`;ctx.fillRect((i*137.31)%w,(i*83.17)%h,1,1)}
   const radius=Math.min(w*.34,h*.37),cx=w/2,cy=h*(.49-blend*.12),faceW=Math.min(w*.48,h*.53),faceH=faceW*1.28;
   const points=Array.from({length:count},(_,i)=>{const yy=1-2*(i+.5)/count,r=Math.sqrt(1-yy*yy),phi=i*2.399963+rot;const sx=Math.cos(phi)*r,sz=Math.sin(phi)*r;const perspective=1+sz*.24;const x0=((i%cols+.5)/cols-.5)*faceW,y0=((Math.floor(i/cols)+.5)/rows-.5)*faceH;return {i,z:sz,x:cx+x0*(1-blend)+sx*radius*perspective*blend,y:cy+y0*(1-blend)+yy*radius*perspective*blend,size:(faceW/cols)*(1-blend)+(14+18*(sz+1)/2)*blend}}).sort((a,b)=>a.z-b.z);
   for(const p of points){const {i,x,y,size,z}=p;ctx.globalAlpha=((1-blend)+blend*(.22+.78*(z+1)/2))*(1-blend*.65);const tw=size*(1-blend)+size*1.5*blend,th=size*(1-blend)+size*.95*blend;
    if(portrait.complete&&portrait.naturalWidth&&blend<1){ctx.drawImage(portrait,(i%cols)*portrait.width/cols,Math.floor(i/cols)*portrait.height/rows,portrait.width/cols,portrait.height/rows,x-tw/2,y-th/2,tw-1,th-1)}
    if(blend>0){ctx.globalAlpha*=blend;ctx.drawImage(pictures[i%pictures.length],x-tw/2,y-th/2,tw-1,th-1)}
   }
   ctx.globalAlpha=1;
  };frame=requestAnimationFrame(draw);
  return()=>{destroyed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();media.removeEventListener("change",change)};
 },[]);
 const p=tiles[selected];
 return <div className="world-scroll" ref={section}><div className={"world-pin"+(showProject?" showing-project":"")}><div className="world-top"><span>A WORLD OF IDEAS</span><span>{tiles.length} PROJECTS / ONE CURIOUS MIND</span></div><canvas ref={canvas} aria-label="Portrait mosaic that becomes a rotating globe of project images" role="img" onPointerDown={e=>{drag.current={...drag.current,active:true,x:e.clientX};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current.active){drag.current.rotation+=(e.clientX-drag.current.x)*.007;drag.current.x=e.clientX}}} onPointerUp={()=>{drag.current.active=false}} onPointerCancel={()=>{drag.current.active=false}}/>{showProject&&<Link key={p.href} className="world-project-preview" href={p.href} aria-label={"Open "+p.title}>
 <div className="world-project-art"><span>{String(selected+1).padStart(2,"0")}</span><strong>{p.title}</strong><small>EXPLORE THE PROJECT ↗</small></div>
 <span className="world-preview-open">Open project ↗</span></Link>}
 <div className="world-instruction">{showProject?"SCROLL FOR NEXT PROJECT · CLICK TO EXPLORE":"SCROLL TO EXPLORE MY PROJECTS"}</div><div className="world-bottom"><div><span className="world-number">{String(selected+1).padStart(2,"0")}</span><Link href={p.href}>{p.title} ↗</Link></div><div className="world-controls"><button aria-label="Previous project" onClick={()=>move(-1)}>←</button><span aria-live="polite">{selected+1} / {tiles.length}</span><button aria-label="Next project" onClick={()=>move(1)}>→</button><button aria-pressed={isPaused} onClick={()=>{paused.current=!isPaused;setPaused(!isPaused)}}>{isPaused?"Play":"Pause"}</button></div></div></div></div>
}
