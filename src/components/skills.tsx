"use client";

import { type CSSProperties, useState } from "react";
import { Atom, Braces, BrainCircuit, Coffee, CodeXml, Container, Database, GitBranch, Hexagon, Layers3, Leaf, Link2, Network, PanelsTopLeft, Server, ShieldCheck, Sparkles, Terminal, Workflow, Wrench, Zap } from "lucide-react";
import { skills } from "@/data";

const categories = [
  { title: "Languages", subtitle: "The foundations of how I build.", icon: Braces, color: "#d8acd9", note: "Practice in action", link: "https://leetcode.com/u/pavanpratheek/", label: "900+ problems on LeetCode" },
  { title: "Frontend", subtitle: "Interfaces that make things simpler.", icon: PanelsTopLeft, color: "#e1b7f0", note: "Explore the interface", link: "/projects/timetide", label: "TimeTide" },
  { title: "Backend", subtitle: "The logic behind the experience.", icon: Server, color: "#e5c8eb", note: "Backend contribution", link: "/projects/pantry-management", label: "AI Pantry Manager" },
  { title: "Databases", subtitle: "Structured data. Searchable knowledge.", icon: Database, color: "#cfa6df", note: "Schema design & queries", link: "/projects/timetide", label: "TimeTide" },
  { title: "AI & retrieval", subtitle: "Connecting questions to useful answers.", icon: BrainCircuit, color: "#f0c2e1", note: "Document retrieval", link: "/projects/security-alert-assistant", label: "AI Security Alert Assistant" },
  { title: "Tools & platforms", subtitle: "From the first commit to deployment.", icon: Wrench, color: "#d1b6d9", note: "Explore my repositories", link: "https://github.com/PratheekCH", label: "GitHub" },
  { title: "Computer science", subtitle: "The thinking behind the tools.", icon: Network, color: "#dcc6e2" },
];
const marks: Record<string, typeof Braces> = {
  Java: Coffee, Python: CodeXml, React: Atom, HTML5: CodeXml, CSS3: PanelsTopLeft,
  "Node.js": Hexagon, Express: Server, FastAPI: Zap, "REST APIs": Workflow,
  WebSockets: Network, "JWT authentication": ShieldCheck, MongoDB: Leaf,
  MySQL: Database, ChromaDB: Layers3, "PL/SQL": Database, SQL: Database,
  "Generative AI": Sparkles, RAG: BrainCircuit, LangChain: Link2,
  "Hugging Face Transformers": BrainCircuit, "Vector embeddings": Layers3,
  Git: GitBranch, GitHub: GitBranch, Docker: Container, Postman: Workflow,
  Vercel: Layers3, Render: Server, "VS Code": CodeXml, "Google Colab": Terminal,
};
const shortNames: Record<string, string> = {
  "Data structures and algorithms": "DSA", "Object-oriented programming": "OOP",
  "Database systems": "DBMS", "Computer networks": "Computer networks", "Operating systems": "Operating systems",
};
export function Skills() {
  const [active, setActive] = useState(0);
  const category = categories[active];
  const Icon = category.icon;
  const items = skills[active].slice(1);
  return <section id="skills" className="toolkit-section" aria-labelledby="toolkit-title">
    <div className="section-heading toolkit-heading">
      <p className="eyebrow">Skills</p>
      <h2 id="toolkit-title">What I <span className="sunset">work with.</span></h2>
      <p>Explore the tools I use and the projects where I’ve applied them.</p>
    </div>
    <div className="skill-atlas">
      <div className="skill-atlas-nav" role="tablist" aria-label="Skill categories">
        {categories.map((item, index) => <button key={item.title} id={`skill-tab-${index}`} role="tab" aria-selected={index === active} aria-controls="skill-panel" onMouseEnter={() => setActive(index)} onClick={() => setActive(index)}>
          <span>{String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span>
        </button>)}
      </div>
      <article id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="skill-atlas-panel" style={{ "--skill-accent": category.color } as CSSProperties}>
        <div className="skill-atlas-symbol"><Icon aria-hidden="true" size={42} strokeWidth={1.2} /></div>
        <p className="eyebrow">MY TOOLKIT / {String(active + 1).padStart(2, "0")}</p>
        <h3>{category.title}<span>.</span></h3>
        <p className="skill-atlas-subtitle">{category.subtitle}</p>
        <ul className="tech-badges" aria-label={category.title}>{items.map(item => {
          const Mark = marks[item] || Braces;
          return <li key={item} title={item}>{item === "JavaScript" || item === "C" ? <span className="tech-monogram" aria-hidden="true">{item === "JavaScript" ? "JS" : "C"}</span> : <Mark size={17} strokeWidth={1.7} aria-hidden="true" />}<span>{shortNames[item] || item}</span></li>;
        })}</ul>
        {category.link && <div className="skill-evidence"><span>{category.note}</span><a href={category.link}>{category.label} ↗</a></div>}
      </article>
    </div>
  </section>;
}

