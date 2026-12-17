import "./globals.css";
import "./ember.css";
import "./editorial.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Header } from "@/components/header";
import { Footer } from "@/components/ui";
import { name, role, intro } from "@/data";
import { origin } from "@/site";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: name + " — " + role, template: "%s | " + name },
  description: intro,
  authors: [{ name }],
  openGraph: {
    type: "website",
    siteName: name,
    title: name + " — " + role,
    description: intro,
    images: ["/share.png"],
  },
  twitter: { card: "summary_large_image", images: ["/share.png"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
