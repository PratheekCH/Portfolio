"use client";
import { useEffect, useRef, useState } from "react";
import { Search, Terminal, X } from "lucide-react";
import { nav, projects, skills, socials, resume, email, name, certificates, internships } from "@/data";

const pages = [
  ...nav.map(label=>({label,href:"/#"+label.toLowerCase(),detail:"Section",keywords:label==="Skills"?skills.flat().join(" "):label==="Experience"?internships.flat().join(" "):label==="Achievements"?certificates.map(c=>c[0]).join(" "):""})),
  ...projects.map(p=>({label:p.title,href:"/projects/"+p.slug,detail:"Project",keywords:p.stack.join(" ")+" "+p.focus})),
  {label:"Résumé",href:resume,detail:"PDF",keywords:"resume cv download"},
  ...Object.entries(socials).map(([label,href])=>({label,href,detail:"Profile",keywords:""}))
];
const commands: Record<string,string> = {
  help:"Try about, projects, skills, education, contact, resume, theme or clear.",
  about:name+" · Software developer in Vijayawada, India. I work on web applications, databases and AI retrieval.",
  projects:"Explore my four projects below.",
  skills:skills.map(([group,...items])=>group+" — "+items.join(", ")).join("\n"),
  education:"B.Tech, CSE (Data Science) · PVPSIT · Class of 2027 · 9.04 CGPA",
  contact:email, resume:"Open my résumé below."
};
export function Role(){
  const roles=["software developer","full-stack developer","backend developer"];
  const [i,set]=useState(0);
  useEffect(()=>{
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const id=setInterval(()=>{if(!motion.matches&&!document.hidden)set(n=>(n+1)%3)},3800);
    return ()=>clearInterval(id);
  },[]);
  return <p className="role">I’m a <strong key={i}>{roles[i]}</strong></p>;
}
export function Explore({theme}:{theme:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null);
  const [mode,setMode]=useState<"search"|"terminal">("search"),[q,setQ]=useState(""),[index,setIndex]=useState(0);
  const [history,setHistory]=useState<{cmd:string;answer:string}[]>([]);
  function open(which:"search"|"terminal"){
    setMode(which);setQ("");setIndex(0);dialog.current?.showModal();
    requestAnimationFrame(()=>input.current?.focus());
  }
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open("search")}};
    document.addEventListener("keydown",key);return ()=>document.removeEventListener("keydown",key);
  },[]);
  const results=pages.filter(p=>(p.label+" "+p.keywords).toLowerCase().includes(q.trim().toLowerCase()));
  function run(value:string){
    const cmd=value.trim().toLowerCase();if(!cmd)return;
    setQ("");if(cmd==="clear"){setHistory([]);return}
    if(cmd==="theme")theme();
    setHistory(h=>[...h,{cmd,answer:cmd==="theme"?"Theme switched.":Object.hasOwn(commands,cmd)?commands[cmd]:"Unknown command. Type help for options."}]);
    requestAnimationFrame(()=>input.current?.scrollIntoView({block:"nearest"}));
  }
  return <>
    <button className="terminal-trigger" onClick={()=>open("terminal")} aria-label="Open portfolio terminal" title="Portfolio terminal"><Terminal size={17}/><span>Terminal</span></button>
    <button className="icon search-trigger" onClick={()=>open("search")} aria-label="Search portfolio" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl or Cmd + K)"><Search/></button>
    <dialog ref={dialog} className="explorer" aria-labelledby="explore-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="explore-inner">
        <div className="dialog-head"><strong id="explore-title">{mode==="search"?"Search portfolio":"pratheek / portfolio"}</strong><button className="icon" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
        {mode==="terminal"&&<div className="console"><p>Welcome. {commands.help}</p><div className="suggestions">{["about","projects","skills","contact","clear"].map(c=><button key={c} onClick={()=>{run(c);input.current?.focus()}}>{c}</button>)}</div><div role="log">{history.map(({cmd,answer},i)=><div key={i}><b>$ {cmd}</b><p>{answer}</p>{cmd==="projects"&&projects.map(p=><a key={p.slug} href={"/projects/"+p.slug}>{p.title}</a>)}{cmd==="resume"&&<a href={resume}>View résumé</a>}{cmd==="contact"&&<a href={"mailto:"+email}>Write an email</a>}</div>)}</div></div>}
        <div className="query">{mode==="terminal"?<Terminal size={19}/>:<Search size={19}/>}<input ref={input} autoComplete="off" aria-label={mode==="search"?"Search sections and projects":"Portfolio command"} placeholder={mode==="search"?"Search projects, skills, or pages…":"Type a command…"} value={q} onChange={e=>{setQ(e.target.value);setIndex(0)}} onKeyDown={e=>{
          if(mode==="terminal"){if(e.key==="Enter")run(q);return}
          if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const n=Math.max(0,Math.min(results.length-1,index+(e.key==="ArrowDown"?1:-1)));setIndex(n);document.getElementById("result-"+n)?.scrollIntoView({block:"nearest"})}
          if(e.key==="Enter")document.getElementById("result-"+index)?.click();
        }}/></div>
        {mode==="search"&&<div className="results">{results.length===0&&<p>No matches. Try a project name or technology.</p>}{results.map((p,i)=><a key={p.href} id={"result-"+i} className={index===i?"chosen":""} href={p.href} onClick={()=>dialog.current?.close()}>{p.label}<small>{p.detail}</small></a>)}</div>}
      </div>
    </dialog>
  </>;
}
