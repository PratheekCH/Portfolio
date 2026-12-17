import { ShieldCheck, FileText, Search, Timer, Leaf, ShoppingBasket, Mail, Check, Apple, Carrot, Database, Sparkles } from "lucide-react";

export function Art({slug}:{slug:string}){
  return <div className={"cover "+slug} aria-hidden="true">
    <div className="cover-scene">
      {slug==="security-alert-assistant"&&<>
        <div className="mini-panel docs"><FileText/><span/><span/><span/></div>
        <div className="mini-panel answer"><Sparkles/><span/><span/><span/></div>
        <div className="seal"><ShieldCheck size={62} strokeWidth={1.4}/></div>
        <Database className="satellite left"/><Search className="satellite right"/>
      </>}
      {slug==="timetide"&&<>
        <div className="mini-panel graph">{[24,42,32,66,48,73,56].map((h,i)=><i key={i} style={{height:h}}/>)}</div>
        <div className="dial"><Timer size={20}/><b>25:00</b><small>FOCUS</small></div>
        <div className="mini-panel task-lines"><Check/><span/><span/><span/></div>
      </>}
      {slug==="pantry-management"&&<>
        <div className="produce"><Carrot/><Apple/><Leaf/></div><ShoppingBasket className="basket" strokeWidth={1.35}/>
        <div className="mini-panel grocery"><Check/><span/><span/><span/></div>
      </>}
      {slug==="hr-letter-bot"&&<>
        <div className="mini-panel letter"><FileText/><span/><span/><span/><span/></div>
        <Mail className="envelope" strokeWidth={1.2}/><div className="stamp"><Check/></div>
      </>}
    </div>
  </div>
}
