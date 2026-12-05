"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PAGES, href, UPDATED } from "./nav";

// ---------- logo (built from the Figma components: mark paths + FAIRE Octave wordmark) ----------
export function Mark({ size = 48, bottom = "#4F002B", top = "#FFC500" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 142 142" aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <path d="M0 20.3121C0 9.09403 9.09404 0 20.3121 0H121.4C132.618 0 141.712 9.09403 141.712 20.3121V70.8561H0V20.3121Z" fill={top} />
      <path d="M0 70.8561H141.712V121.4C141.712 132.618 132.618 141.712 121.4 141.712H20.3121C9.09403 141.712 0 132.618 0 121.4V70.8561Z" fill={bottom} />
      <path d="M112.836 70.883C112.06 70.8639 111.276 70.8561 110.484 70.8561C89.5044 70.8561 70.5014 77.5859 46.3552 96.3643V72.9824C46.3552 71.5651 45.5621 70.8561 43.5829 70.8561H110.484H112.897L112.836 70.883Z" fill={top} />
    </svg>
  );
}
export function Lockup({ size = 48, dark = false, stacked = false }) {
  const ink = dark ? "#F3F4EF" : "#4F002B";
  return (
    <span style={{ display: "inline-flex", flexDirection: stacked ? "column" : "row", alignItems: "center", gap: stacked ? size * 0.08 : size * 0.18 }} aria-label="memrise">
      <Mark size={size} bottom={dark ? "#EC4E32" : "#4F002B"} />
      <span style={{ fontFamily: "var(--serif)", fontSize: size * (stacked ? 0.46 : 0.8), lineHeight: 1, color: ink, letterSpacing: "-0.01em", marginTop: stacked ? 0 : -size * 0.08 }}>memrise</span>
    </span>
  );
}

// ---------- page shell ----------
export function Shell({ children }) {
  const path = usePathname();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  const cur = PAGES.find((p) => href(p) === path) || PAGES[0];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PAGES;
    return PAGES.filter((p) => (p.title + " " + p.keywords + " " + p.anchors.map((a) => a[1]).join(" ")).toLowerCase().includes(s));
  }, [q]);
  let lastGroup = null;
  return (
    <div className="bg-root" id="bg-root">
      <div className="bg-top">
        <Link href="/brand"><Lockup size={28} /></Link>
        <button className="bg-btn light" style={{ height: 36 }} onClick={() => setOpen(true)}>Menu</button>
      </div>
      {open && <div className="bg-scrim" onClick={() => setOpen(false)} />}
      <div className="bg-shell">
        <aside className={`bg-side${open ? " open" : ""}`}>
          <Link href="/brand" className="bg-brand"><Lockup size={34} /></Link>
          <div className="bg-brand-sub">Brand guidelines · Korean for real life</div>
          <input className="bg-search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the guidelines" />
          <nav>
            {list.map((p) => {
              const on = p === cur && !q;
              const head = p.group !== lastGroup ? (lastGroup = p.group) : null;
              return (
                <div key={p.slug}>
                  {head && <div className="bg-group">{head}</div>}
                  <Link href={href(p)} className={`bg-link${on ? " on" : ""}`}>{p.title}</Link>
                  {(on || q) && (
                    <div className="bg-sub">
                      {p.anchors.map(([id, label]) => <Link key={id} href={`${href(p)}#${id}`} onClick={() => setOpen(false)}>{label}</Link>)}
                    </div>
                  )}
                </div>
              );
            })}
            {!list.length && <div className="bg-p" style={{ fontSize: 14, padding: "4px 10px" }}>No matches.</div>}
          </nav>
          <div className="bg-side-foot">
            Jenna Choi · CD5 Visual IxD · Fall 2026<br />
            <a href="/home" target="_blank" rel="noreferrer">Open the prototype ↗</a>
          </div>
        </aside>
        <div className="bg-body">
          <main className="bg-main">{children}</main>
          <Toc page={cur} key={path} />
        </div>
      </div>
    </div>
  );
}

function Toc({ page }) {
  const [on, setOn] = useState(page.anchors[0]?.[0]);
  useEffect(() => {
    const root = document.getElementById("bg-root"); if (!root) return;
    const tick = () => {
      let cur = page.anchors[0]?.[0];
      for (const [id] of page.anchors) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 160) cur = id; }
      setOn(cur);
    };
    tick(); root.addEventListener("scroll", tick, { passive: true });
    return () => root.removeEventListener("scroll", tick);
  }, [page]);
  return (
    <aside className="bg-toc">
      <div className="t">On this page</div>
      {page.anchors.map(([id, label]) => <a key={id} href={`#${id}`} className={on === id ? "on" : ""}>{label}</a>)}
    </aside>
  );
}

export function Page({ title, lede, children, crumb }) {
  const path = usePathname();
  const i = Math.max(0, PAGES.findIndex((p) => href(p) === path));
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  useEffect(() => { // land at the top of a new page, or at its #anchor
    const root = document.getElementById("bg-root"); if (!root) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView(); else root.scrollTop = 0;
  }, [path]);
  return (
    <>
      <div className="bg-crumb">Memrise / <b>{crumb || PAGES[i].title}</b> · {UPDATED}</div>
      <h1 className="bg-h1">{title}</h1>
      {lede && <p className="bg-lede">{lede}</p>}
      {children}
      <div className="bg-pn">
        {prev && <Link href={href(prev)}><small>← Previous</small><strong>{prev.title}</strong></Link>}
        {next && <Link href={href(next)} className="next"><small>Next →</small><strong>{next.title}</strong></Link>}
      </div>
      <div className="bg-foot"><span>{UPDATED}</span><span>Memrise rebrand · Jenna Choi · Communication Design 5: Visual IxD</span></div>
    </>
  );
}

export function Sec({ id, title, children, intro }) {
  return (
    <section id={id} className="bg-sec">
      <h2 className="bg-h2">{title}</h2>
      {intro && <p className="bg-p">{intro}</p>}
      {children}
    </section>
  );
}
export function Fig({ src, cap, alt, pad, bg, style, contain, ratio, pos }) {
  return (
    <figure className="bg-fig">
      <div className={`bg-tile${pad ? " pad" : ""}`} style={{ background: bg, aspectRatio: ratio, ...style }}>
        <img src={src} alt={alt || cap || ""} loading="lazy" style={ratio ? { width: "100%", height: "100%", objectFit: contain ? "contain" : "cover", objectPosition: pos || "center" } : contain ? { objectFit: "contain" } : undefined} />
      </div>
      {cap && <figcaption className="bg-cap">{cap}</figcaption>}
    </figure>
  );
}
export function Phone({ src, cap, live, width }) {
  return (
    <figure className="bg-fig" style={{ width }}>
      <div className="bg-phone">
        {live ? <iframe src={src} title={cap || "Prototype"} style={{ aspectRatio: "420 / 912", width: "100%" }} /> : <img src={src} alt={cap || "App screen"} loading="lazy" />}
      </div>
      {cap && <figcaption className="bg-cap" style={{ textAlign: "center" }}>{cap}</figcaption>}
    </figure>
  );
}
export function Note({ children }) {
  return <div className="bg-note"><span>✎</span><span>{children}</span></div>;
}
export function Copy({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button className="bg-copy" onClick={() => { try { navigator.clipboard.writeText(text); } catch (e) {} setDone(true); setTimeout(() => setDone(false), 1200); }}>
      {done ? "Copied" : "Copy"}
    </button>
  );
}
