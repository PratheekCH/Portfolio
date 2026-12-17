import { github, nav, socials, name } from "@/data";
import { ExternalLink } from "lucide-react";
export function SocialIcon({ network }: { network: "GitHub" | "LinkedIn" }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {network === "GitHub" ? (
        <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.73-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.13-.12-.3-.52-1.48.12-3.09 0 0 .98-.31 3.19 1.2a11.1 11.1 0 0 1 5.81 0c2.21-1.51 3.18-1.2 3.18-1.2.64 1.61.24 2.79.12 3.09.75.82 1.2 1.86 1.2 3.13 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
      ) : (
        <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9C2 21.31 2.69 22 3.55 22h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.63c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44V19h-3V9.5h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.56 2 3.56 4.59V19Z" />
      )}
    </svg>
  );
}
export function Out({
  href,
  children,
  className = "link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ExternalLink size={15} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <strong>{name}</strong>
          <nav aria-label="Footer">
            {nav.map((n) => (
              <a key={n} href={"/#" + n.toLowerCase()}>
                {n}
              </a>
            ))}
          </nav>
        </div>
        <div className="foot">
          <small>
            © {new Date().getFullYear()} {name}
          </small>
          <div className="flex gap-5">
            <a href={github}>GitHub</a>
            <a href={socials.LinkedIn}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
