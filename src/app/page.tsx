import Image from "next/image";
import {
  Download,
  MapPin, Layers,
  Mail,
  CodeXml,
  GraduationCap,
  Trophy,
  FileBadge,
} from "lucide-react";
import {
  name,

  email,
  resume,
  socials,
  education,
  internships,
  awards,
  certificates,
} from "@/data";
import { Out, SocialIcon } from "@/components/ui";
import { Skills } from "@/components/skills";
import { ProjectsGrid } from "@/components/projects-grid";
import { ContactForm } from "@/components/contact";
import { Role } from "@/components/explore";
import { PortraitJourney } from "@/components/portrait-journey";
import { ScrollStatement } from "@/components/scroll-statement";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main id="main" className="wrap">
      <PortraitJourney />
      <section id="home" className="majd-hero">
        <span className="hero-star star-left" aria-hidden="true">✦</span>
        <p className="hero-overline">CHEEDALLA PAVAN PRATHEEK</p>
        <h1>SOFTWARE<br/>ENGINEER</h1>
        <a className="hero-portrait" href="#about" aria-label="Meet Pavan Pratheek"><Image src="/pratheek.jpg" width={730} height={781} alt={name} priority/></a>
        <span className="hero-star star-right" aria-hidden="true">✦</span>
        <div className="hero-baseline"><span>© {new Date().getFullYear()}</span><a href="#projects">SCROLL TO EXPLORE ↘</a><span>/ FULL STACK &amp; AI</span></div>
      </section>
      <section id="about" className="majd-about">
        <div className="about-title"><p className="eyebrow">A little about me</p><h2>Hey! I’m<br/>Pratheek<span>.</span></h2><p>I’m a developer based in Vijayawada, India, building useful web applications and AI tools.</p></div>
        <div className="about-portrait"><Image src="/pratheek.jpg" width={730} height={781} alt="Pavan Pratheek"/><span>CURIOUS BY NATURE.<br/>DEVELOPER BY CHOICE.</span></div>
        <div className="prose"><Role/><p>I’m {name}, a Computer Science and Engineering student specializing in Data Science at Prasad V. Potluri Siddhartha Institute of Technology, graduating in 2027.</p><p>My work spans MongoDB data models, Node.js backends and document retrieval with ChromaDB. I’m looking for opportunities in software engineering, frontend, backend, and data science.</p><div className="actions"><a className="btn primary" href={resume} download>Résumé <Download/></a><a className="link" href="#contact">Get in touch ↗</a></div></div>
      </section>
      <ScrollStatement />
      <section id="projects" className="work-section">
        <div className="work-heading">
          <div><p className="eyebrow">Projects</p><h2>Selected <span className="sunset">projects.</span></h2></div>
          <a className="link" href={socials.GitHub} target="_blank" rel="noreferrer">More on GitHub</a>
        </div>
        <ProjectsGrid />
      </section>
      <Skills />
      <section id="experience">
        <p className="eyebrow">Background</p><h2>Education &amp; <span className="sunset">experience.</span></h2>
        <div className="pair">
          <div>
            <h3>
              <GraduationCap />
              Education
            </h3>
            {education.map(([date, title, school, score]) => (
              <article className="entry" key={title}>
                <small>{date}</small>
                <h4>{title}</h4>
                <p>{school}</p>
                <p>{score}</p>
              </article>
            ))}
          </div>
          <div>
            <h3>
              <FileBadge />
              Virtual internships
            </h3>
            <p>Three 10-week programs through AICTE and EduSkills.</p>
            {internships.map(([title, provider, id]) => (
              <article className="entry flex items-center gap-4" key={title}>
                <a href={"/media/" + id + ".webp"} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} certificate preview`}>
                  <Image
                    src={"/media/" + id + ".webp"}
                    width={76}
                    height={92}
                    alt=""
                    sizes="64px"
                    className="h-auto w-16 shrink-0 rounded-sm"
                  />
                </a>
                <div>
                  <h4>{title}</h4>
                  <p>{provider}</p>
                  <Out href={"/media/" + id + ".webp"}>
                    View certificate preview
                  </Out>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="leadership">
          <h3>Student Council Member</h3>
          <p>
            I helped coordinate campus technical festivals, workshops and
            student activities.
          </p>
        </div>
      </section>
      <section id="achievements">
        <p className="eyebrow">Recognition</p><h2>Milestones &amp; <span className="sunset">awards.</span></h2>
        <div className="pair">
          <div>
            <h3>
              <Trophy />
              Competitions
            </h3>
            {awards.map(([place, title, info]) => (
              <article className="entry" key={title}>
                <small>{place}</small>
                <h4>{title}</h4>
                <p>{info}</p>
              </article>
            ))}
          </div>
          <div className="coding-intro">
            <h3><CodeXml /> Problem solving</h3>
            <p>Practice, contests, and consistent problem solving across coding platforms.</p>
            <div className="stats">
              <div><b>900+</b>LeetCode problems solved</div>
              <div><b>1,821</b>LeetCode rating</div>
            </div>
          </div>
        </div>
        <div className="coding-profiles" aria-label="Coding profiles">
          <div className="coding-profiles-heading"><p className="eyebrow">Find me online</p><h3>Coding profiles<span>.</span></h3></div>
          {(["LeetCode", "CodeChef", "Codeforces"] as const).map((n, index) => (
            <a key={n} href={socials[n]} target="_blank" rel="noopener noreferrer" className="coding-profile">
              <span className="coding-profile-index">0{index + 1}</span><strong>{n}</strong><span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="cert-header"><div><p className="eyebrow">Always learning</p><h3 className="cert-title">Credentials<span>.</span></h3></div><p>Courses and certifications that reflect my curiosity and continued learning.</p></div>
        <div className="certs">
          {certificates.map(([title, issuer, url], index) => (
            <article key={title}>
              <div className="cert-top"><span>{String(index + 1).padStart(2, "0")} / CERTIFICATE</span><FileBadge aria-hidden="true" size={24}/></div>
              <div className="cert-info">
                <h4>{title}</h4>
                <p>{issuer}</p>
              </div>
              {url && <Out href={url}>View certificate</Out>}
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="pair">
        <div>
          <p className="eyebrow">Contact</p><h2>Let’s <span className="sunset">talk.</span></h2>
          <p>
            Have an opportunity or a question about a project? I’d be glad to
            hear from you.
          </p>
          <a className="email link" href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <div className="actions">
            {Object.entries(socials).map(([n, url]) => (
              <Out key={n} href={url}>
                {n}
              </Out>
            ))}
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
