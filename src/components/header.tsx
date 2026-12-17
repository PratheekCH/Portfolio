"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Explore } from "./explore";
import { nav } from "@/data";
export function Header() {
  const path = usePathname(),
    [open, setOpen] = useState(false),
    [active, setActive] = useState("Home"),
    toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open)
      document.querySelector<HTMLAnchorElement>("#navigation a")?.focus();
  }, [open]);
  useEffect(() => {
    setOpen(false);
    if (path != "/") {
      setActive("Projects");
      return;
    }
    const update = () => {
      if (window.scrollY < 5) {
        setActive("Home");
        return;
      }
      const current = nav
        .filter(
          (n) =>
            (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
              .top ?? Infinity) <=
            window.innerHeight * 0.35,
        )
        .pop();
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : current || "Home",
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path]);
  function theme() {
    const el = document.documentElement;
    el.dataset.theme = el.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", el.dataset.theme);
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="reading-progress" aria-hidden="true"/>
      <div className="wrap bar">
        <a href="/#home" className="brand" onClick={() => setOpen(false)}>
          Pavan<span className="sunset">Pratheek.</span>
        </a>
        <nav aria-label="Main" id="navigation" className={open ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n} className={n==="Contact"?"mobile-contact":undefined}
              href={"/#" + n.toLowerCase()}
              aria-current={active === n ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <Explore theme={theme}/>
          <button
            className="icon theme"
            aria-label="Switch light or dark theme"
            onClick={theme}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <a className="contact-cta" href="/#contact" onClick={()=>setOpen(false)}>Get in touch</a>
          <button
            ref={toggle}
            className="icon menu"
            aria-controls="navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
