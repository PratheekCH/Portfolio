import Link from "next/link";
export default function Missing() {
  return (
    <main id="main" className="wrap case">
      <h1>Page not found</h1>
      <Link className="btn" href="/#projects">
        Browse projects
      </Link>
    </main>
  );
}
