import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import alert from "../../../../public/media/alert.webp";
import evidence from "../../../../public/media/evidence.webp";
import timer from "../../../../public/media/timer.webp";
import progress from "../../../../public/media/progress.webp";
import analytics from "../../../../public/media/analytics.webp";
const screenshots: Record<string, typeof alert> = {
  alert,
  evidence,
  timer,
  progress,
  analytics,
};
import { projects, name } from "@/data";
import { Out, Tags } from "@/components/ui";
import { Art } from "@/components/art";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: "/projects/" + p.slug },
    openGraph: {
      title: p.title + " | " + name,
      description: p.summary,
      images: ["/share.png"],
    },
  };
}
export default async function Detail(props: Props) {
  const p = await project(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main id="main" className="wrap case">
      <Link className="link" href="/#projects">
        All projects
      </Link>
      <div className="case-top">
        <div>
          <p className="meta">
            {p.year} · {p.team ? "Team project" : "Individual project"} ·{" "}
            {p.category}
          </p>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <div className="actions">
            {p.repo && (
              <Out className="btn" href={p.repo}>
                GitHub repository
              </Out>
            )}
            {p.demo && (
              <Out className="btn primary" href={p.demo}>
                Live demo
              </Out>
            )}
          </div>
        </div>
        <Art slug={p.slug} />
      </div>
      <div className="story">
        <h2>The problem</h2>
        <p>{p.problem}</p>
        <h2>My contribution</h2>
        <p>{p.contribution}</p>
        <h2>How it works</h2>
        <ul className="bullets">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h2>Technologies</h2>
        <Tags items={p.stack} />
        {p.images.length > 0 && (
          <>
            <h2>Project screenshots</h2>
            {p.images.map(([id, caption]) => (
              <figure key={id}>
                <a
                  href={"/media/" + id + ".webp"}
                  aria-label={"Open full image. " + caption}
                >
                  <Image
                    unoptimized
                    width={screenshots[id].width}
                    height={screenshots[id].height}
                    src={"/media/" + id + ".webp"}
                    alt={caption}
                  />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </>
        )}
      </div>
      <div className="case-end">
        <Link className="link" href="/#projects">
          All projects
        </Link>
        <Link className="link" href={"/projects/" + next.slug}>
          Next project · {next.title}
        </Link>
      </div>
    </main>
  );
}
