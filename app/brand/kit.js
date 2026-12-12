"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PAGES, href, UPDATED, BYLINE } from "./nav";
import { scriptLink } from "./script/link";

// ---------- logo (built from the Figma components: mark paths + FAIRE Octave wordmark) ----------
export function Mark({ size = 48, bottom = "#4F002B", top = "#FFC500", style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 142 142" aria-hidden="true" style={{ display: "block", flex: "none", ...style }}>
      <path d="M0 20.3121C0 9.09403 9.09404 0 20.3121 0H121.4C132.618 0 141.712 9.09403 141.712 20.3121V70.8561H0V20.3121Z" fill={top} />
      <path d="M0 70.8561H141.712V121.4C141.712 132.618 132.618 141.712 121.4 141.712H20.3121C9.09403 141.712 0 132.618 0 121.4V70.8561Z" fill={bottom} />
      <path d="M112.836 70.883C112.06 70.8639 111.276 70.8561 110.484 70.8561C89.5044 70.8561 70.5014 77.5859 46.3552 96.3643V72.9824C46.3552 71.5651 45.5621 70.8561 43.5829 70.8561H110.484H112.897L112.836 70.883Z" fill={top} />
    </svg>
  );
}
export function Lockup({ size = 48, dark = false, stacked = false, ink }) {
  const c = ink || (dark ? "#F3F4EF" : "#4F002B");
  return (
    <span style={{ display: "inline-flex", flexDirection: stacked ? "column" : "row", alignItems: "center", gap: stacked ? size * 0.08 : size * 0.18 }} aria-label="memrise">
      <Mark size={size} bottom={dark ? "#EC4E32" : "#4F002B"} />
      <span style={{ fontFamily: "var(--serif)", fontSize: size * (stacked ? 0.46 : 0.8), lineHeight: 1, color: c, letterSpacing: "-0.01em", marginTop: stacked ? 0 : -size * 0.08 }}>memrise</span>
    </span>
  );
}

const SearchIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
const PanelIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></svg>;

// ---------- page shell: sidebar + content ----------
// The speaker script (/brand/script) is a plain page for a second window: no sidebar, no presenting.
export function Shell({ children }) {
  return usePathname() === "/brand/script" ? children : <BrandShell>{children}</BrandShell>;
}

let PENDING_GOTO = null; // a slide the script asked for on another page

function BrandShell({ children }) {
  const path = usePathname();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);       // mobile drawer
  const [collapsed, setCollapsed] = useState(false); // desktop sidebar
  const [active, setActive] = useState(null);
  useEffect(() => { setOpen(false); }, [path]);
  const cur = PAGES.find((p) => href(p) === path) || PAGES[0];

  // which section is on screen (for the sub-nav), and reveal-on-scroll
  useEffect(() => {
    const root = document.getElementById("bg-root"); if (!root) return;
    const tick = () => {
      let id = cur.anchors[0]?.[0];
      for (const [a] of cur.anchors) { const el = document.getElementById(a); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) id = a; }
      setActive(id);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }); // Gleam g-area: 8% into view
    const watch = () => document.querySelectorAll(".bg-reveal:not(.in)").forEach((el) => io.observe(el));
    watch(); const t = setTimeout(watch, 300);
    tick(); root.addEventListener("scroll", tick, { passive: true });
    return () => { root.removeEventListener("scroll", tick); io.disconnect(); clearTimeout(t); };
  }, [cur]);

  // Presenting: with the sidebar collapsed, ↓ / ↑ step through the page one frame (cover, section, pager) at a time,
  // and carry on to the next / previous page at the ends.
  const router = useRouter();
  useEffect(() => {
    if (!collapsed) return;
    const onKey = (e) => {
      if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key) || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target; if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
      const root = document.getElementById("bg-root"); if (!root) return;
      e.preventDefault();
      const down = e.key === "ArrowDown" || e.key === "PageDown";
      const y = root.scrollTop, vh = root.clientHeight, max = root.scrollHeight - vh;
      const tops = [...root.querySelectorAll("main header.bg-cover, main .bg-fr")]
        .map((el) => Math.min(max, Math.round(layTop(el) - (el.classList.contains("bg-fr") && el.closest(".bg-split") ? parseFloat(getComputedStyle(el).marginTop) || 0 : 0) - root.getBoundingClientRect().top + y)))
        .filter((v, i, a) => a.indexOf(v) === i).sort((p, q) => p - q);
      const i = PAGES.findIndex((p) => href(p) === path);
      let to;
      if (down) {
        const next = tops.find((v) => v > y + 4);
        if (next === undefined || y >= max - 4) { if (PAGES[i + 1]) router.push(href(PAGES[i + 1])); return; }
        to = next - y > vh * 1.08 ? y + Math.round(vh * 0.9) : next; // a frame taller than the screen: page through it
      } else {
        if (y <= 4) { if (i > 0) router.push(href(PAGES[i - 1])); return; }
        const prev = [...tops].reverse().find((v) => v < y - 4) ?? 0;
        to = y - prev > vh * 1.08 ? y - Math.round(vh * 0.9) : prev;
      }
      root.scrollTo({ top: to, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [collapsed, path, router]);

  // Presenting: every frame fills the screen like a slide. A section that fits is one frame, centred; one that
  // doesn't is narrowed a little (images shrink with it), and failing that split into its parts, each its own frame.
  useEffect(() => {
    const root = document.getElementById("bg-root"); if (!root) return;
    const PROPS = ["paddingTop", "paddingBottom", "marginTop", "marginBottom", "maxWidth", "marginLeft", "marginRight", "zoom"];
    const set = (el, k, v) => {
      if (!el.dataset.pres) el.dataset.pres = JSON.stringify(PROPS.map((p) => el.style[p]));
      el.style[k] = v;
    };
    const resetAll = () => {
      root.querySelectorAll("[data-pres]").forEach((el) => {
        const old = JSON.parse(el.dataset.pres); PROPS.forEach((p, i) => { el.style[p] = old[i]; });
        delete el.dataset.pres;
      });
      root.querySelectorAll(".bg-fr, .bg-split").forEach((el) => el.classList.remove("bg-fr", "bg-split"));
    };
    if (!collapsed) { resetAll(); return; }
    const PAD = 48, SP = 40;
    const R = (el) => el.getBoundingClientRect();
    const clear = (el) => { ["paddingTop", "paddingBottom"].forEach((k) => set(el, k, "0px")); ["maxWidth", "marginLeft", "marginRight", "zoom"].forEach((k) => set(el, k, "")); };
    // make el fit `avail` px tall: narrow it (images shrink with it), then scale it down a little if that's not enough
    const fit = (el, avail, zooms = [1, 0.92, 0.84, 0.76, 0.68]) => {
      if (R(el).height <= avail) return true;
      const W = R(el).width;
      for (const z of zooms) {
        set(el, "zoom", z < 1 ? String(z) : ""); set(el, "maxWidth", "");
        if (R(el).height <= avail) return true;
        let lo = 0.62, hi = 1, ok = 0;
        for (let k = 0; k < 8; k++) {
          const m = (lo + hi) / 2; set(el, "maxWidth", Math.round(W * m / z) + "px");
          if (R(el).height <= avail) { ok = m; lo = m; } else hi = m;
        }
        if (ok) { set(el, "maxWidth", Math.round(W * ok / z) + "px"); set(el, "marginLeft", "auto"); set(el, "marginRight", "auto"); return true; }
      }
      ["maxWidth", "marginLeft", "marginRight", "zoom"].forEach((k) => set(el, k, ""));
      return false;
    };
    const place = (sec, vh) => {
      const avail = vh - 2 * PAD;
      clear(sec);
      if (fit(sec, avail, [1])) {
        const h = R(sec).height, pt = Math.max(PAD, Math.floor((vh - h) / 2));
        set(sec, "paddingTop", pt + "px"); set(sec, "paddingBottom", Math.max(PAD, vh - h - pt) + "px");
        sec.classList.add("bg-fr"); return;
      }
      ["maxWidth", "marginLeft", "marginRight", "zoom"].forEach((k) => set(sec, k, ""));
      sec.classList.add("bg-split");
      const head = sec.querySelector(":scope > .bg-sec-head"), body = sec.querySelector(":scope > .bg-sec-body");
      let items = [...sec.children];
      if (head && body) { body.classList.add("bg-split"); items = [head, ...body.children]; }
      // containers marked bg-rows may break between their rows
      items = items.flatMap((it) => (it.classList.contains("bg-rows") && R(it).height > avail ? (it.classList.add("bg-split"), [...it.children]) : [it]));
      // split items are flex children, so their margins don't collapse: margins place them, padding never paints a tile bigger
      items.forEach((it) => { clear(it); set(it, "marginTop", ""); set(it, "marginBottom", ""); });
      if (head && body && items[1]) set(items[1], "marginTop", SP + "px");
      items.forEach((it) => { if (R(it).height > avail) fit(it, avail); });
      const groups = []; let cur = [];
      items.forEach((it) => {
        if (cur.length && layTop(it) + R(it).height - layTop(cur[0]) > avail) { groups.push(cur); cur = []; }
        cur.push(it);
      });
      if (cur.length) groups.push(cur);
      groups.map((g) => [g, layTop(g[g.length - 1]) + R(g[g.length - 1]).height - layTop(g[0])]).forEach(([g, gh]) => {
        const mt = Math.max(PAD, Math.floor((vh - gh) / 2));
        set(g[0], "marginTop", mt + "px"); set(g[g.length - 1], "marginBottom", Math.max(PAD, vh - gh - mt) + "px");
        g[0].classList.add("bg-fr");
      });
    };
    const frameTop = (el) => layTop(el) - (el.closest(".bg-split") ? parseFloat(getComputedStyle(el).marginTop) || 0 : 0) - R(root).top + root.scrollTop;
    const run = () => {
      // keep the frame on screen where it is while sizes are recomputed (images arriving, window resized)
      const frames = [...root.querySelectorAll("main header.bg-cover, main .bg-fr")];
      const y = root.scrollTop;
      let anchor = null, off = 0;
      frames.forEach((el) => { const t = frameTop(el); if (t <= y + 4) { anchor = el; off = y - t; } });
      resetAll();
      const vh = root.clientHeight;
      root.querySelectorAll("main .bg-sec").forEach((s) => place(s, vh));
      if (anchor && anchor.isConnected && (anchor.classList.contains("bg-fr") || anchor.matches("header.bg-cover"))) root.scrollTop = Math.round(frameTop(anchor) + off);
    };
    let raf = 0;
    const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); };
    root.querySelectorAll("img[loading=lazy]").forEach((im) => { im.loading = "eager"; });
    run();
    const t1 = setTimeout(later, 500), t2 = setTimeout(later, 1800);
    window.addEventListener("resize", later);
    root.querySelectorAll("img").forEach((im) => { if (!im.complete) im.addEventListener("load", later, { once: true }); });
    return () => { clearTimeout(t1); clearTimeout(t2); cancelAnimationFrame(raf); window.removeEventListener("resize", later); };
  }, [collapsed, path]);

  // The speaker script, open in another window, follows the slide on screen,
  // and moving through the script moves the slides (across pages too).
  useEffect(() => {
    const root = document.getElementById("bg-root"); if (!root) return;
    const secOf = (el) => (el.matches("header.bg-cover") ? "cover" : el.closest("main section[id]")?.id || "cover");
    const geo = () => {
      const y = root.scrollTop, rt = root.getBoundingClientRect().top;
      const frames = collapsed ? [...root.querySelectorAll("main header.bg-cover, main .bg-fr")] : [];
      const top = (el) => layTop(el) - (el.closest(".bg-split") ? parseFloat(getComputedStyle(el).marginTop) || 0 : 0) - rt + y;
      return { y, rt, frames, top };
    };
    const where = () => {
      const { y, rt, frames, top } = geo();
      let sec = "cover", i = 0;
      if (frames.length > 1) {
        let hit = frames[0];
        frames.forEach((el) => { if (top(el) <= y + 8) hit = el; });
        sec = secOf(hit);
        i = frames.slice(0, frames.indexOf(hit)).filter((el) => secOf(el) === sec).length;
      } else {
        root.querySelectorAll("main section[id]").forEach((el) => { if (el.getBoundingClientRect().top - rt < root.clientHeight * 0.35) sec = el.id; });
      }
      return { type: "slide", slug: cur.slug, sec, i };
    };
    const go = (d, instant) => {
      const { y, rt, frames, top } = geo();
      let to = null;
      if (frames.length > 1) {
        const same = frames.filter((el) => secOf(el) === d.sec);
        const el = same[Math.min(d.i || 0, same.length - 1)];
        if (el) to = top(el);
      } else {
        const el = d.sec === "cover" ? root.querySelector("main header.bg-cover") : root.querySelector(`main section[id="${d.sec}"]`);
        if (el) to = el.getBoundingClientRect().top - rt + y;
      }
      if (to !== null && Math.abs(to - y) > 2) root.scrollTo({ top: Math.max(0, Math.round(to)), behavior: instant || document.hidden ? "auto" : "smooth" });
    };
    let last = "", t = 0, link = null;
    const post = (force) => { const w = where(), k = JSON.stringify(w); if (link && (force || k !== last)) { last = k; link.send(w); } };
    link = scriptLink((d) => {
      if (d.type === "ask") post(true);
      if (d.type === "goto") {
        if (d.slug === cur.slug) go(d);
        else { const p = PAGES.find((q) => q.slug === d.slug); if (p) { PENDING_GOTO = d; router.push(href(p)); } }
      }
    });
    const onScroll = () => { clearTimeout(t); t = setTimeout(() => post(), 160); };
    root.addEventListener("scroll", onScroll, { passive: true });
    // a slide asked for from another page: jump once the page is laid out, then snap again after late images
    let arrived = null;
    const t0 = setTimeout(() => {
      if (PENDING_GOTO && PENDING_GOTO.slug === cur.slug) { arrived = PENDING_GOTO; PENDING_GOTO = null; go(arrived, true); } else post(true);
    }, 700);
    const t1 = setTimeout(() => { if (arrived) go(arrived, true); post(); }, 2100);
    return () => { clearTimeout(t); clearTimeout(t0); clearTimeout(t1); root.removeEventListener("scroll", onScroll); link.close(); };
  }, [cur, collapsed]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PAGES;
    return PAGES.filter((p) => (p.title + " " + p.keywords + " " + p.anchors.map((a) => a[1]).join(" ")).toLowerCase().includes(s));
  }, [q]);

  return (
    <div className="bg-root" id="bg-root">
      <div className="bg-top">
        <Link href="/brand" className="bg-brand" aria-label="memrise"><span className="bg-wordmark">memrise</span></Link>
        <button className="bg-btn light" style={{ height: 34 }} onClick={() => setOpen(true)}>Menu</button>
      </div>
      {open && <div className="bg-scrim" onClick={() => setOpen(false)} />}
      {collapsed && <button className="bg-reopen" aria-label="Show sidebar" onClick={() => setCollapsed(false)}><PanelIcon /></button>}
      <div className={`bg-shell${collapsed ? " collapsed" : ""}`}>
        <aside className={`bg-side${open ? " open" : ""}`}>
          <div className="bg-side-head">
            <Link href="/brand" className="bg-brand" aria-label="memrise"><span className="bg-wordmark">memrise</span></Link>
            <button className="bg-icon-btn" aria-label="Hide sidebar" onClick={() => (window.innerWidth <= 767 ? setOpen(false) : setCollapsed(true))}><PanelIcon /></button>
          </div>
          <label className="bg-search"><SearchIcon /><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the guidelines" /></label>
          <nav className="bg-nav">
            {list.map((p) => {
              const on = p === cur;
              return (
                <div key={p.slug}>
                  <Link href={href(p)} className={`bg-link${on ? " on" : ""}`}>{p.title}</Link>
                  {(on || q) && (
                    <div className="bg-sub">
                      {p.anchors.map(([id, label]) => <Link key={id} href={`${href(p)}#${id}`} className={on && active === id ? "on" : ""} onClick={() => setOpen(false)}>{label}</Link>)}
                    </div>
                  )}
                </div>
              );
            })}
            {!list.length && <div style={{ fontSize: 13, color: "#707070", padding: "4px" }}>No matches.</div>}
          </nav>
          <div className="bg-side-foot">{UPDATED}<br /><a href="/home" target="_blank" rel="noreferrer">Open the app ↗</a><br /><a href="/brand/script" onClick={(e) => { e.preventDefault(); window.open("/brand/script", "memrise-script", "width=640,height=900"); }}>Speaker script ↗</a></div>
        </aside>
        <main className="bg-main"><div className="bg-scale">{children}</div></main>
      </div>
    </div>
  );
}

// Decorative cover art
function CoverArt({ c }) {
  if (c.pattern) { // giant marks, tone on tone — like Gleam's oversized logo pattern
    return (
      <div className="bg-cover-art" style={{ opacity: .22 }}>
        <Mark size={720} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "-6%", top: "-18%" }} />
        <Mark size={520} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "38%", bottom: "-30%" }} />
      </div>
    );
  }
  if (c.mark) return <div className="bg-cover-art"><Mark size={360} style={{ position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)" }} /></div>;
  if (c.bubbles) {
    return (
      <div className="bg-cover-art">
        <svg viewBox="0 0 420 200" style={{ position: "absolute", right: 0, bottom: 0, width: "62%" }}><path d="M0 0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420V200H0Z" fill="#FFCF00" /></svg>
      </div>
    );
  }
  if (c.img) return <div className="bg-cover-art"><img className="bg-cover-img" src={c.img} alt="" /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 30%, rgba(0,0,0,.45))" }} /></div>;
  return null;
}

// Gleam's g-reveal: the cover title rises word by word, each line 90ms after the one above.
function RevealTitle({ text, className }) {
  const ref = useRef(null);
  const [isIn, setIn] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const mark = () => {
      let top = null, line = -1;
      el.querySelectorAll(".g-word").forEach((w) => { const t = w.offsetTop; if (top === null || Math.abs(t - top) > 4) { line += 1; top = t; } w.style.setProperty("--line-i", String(line)); });
    };
    mark();
    const ro = new ResizeObserver(mark); ro.observe(el); document.fonts?.ready.then(mark);
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); setIn(true); } }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, [text]);
  const lines = text.split("\n");
  return (
    <h1 ref={ref} aria-label={text} className={`${className} g-reveal${isIn ? " is-in" : ""}`}>
      {lines.map((ln, i) => (
        <Fragment key={i}>
          {ln.split(" ").filter(Boolean).map((w, j, a) => (
            <Fragment key={j}><span className="g-word" aria-hidden="true"><span className="g-word-in">{w}</span></span>{j < a.length - 1 ? " " : ""}</Fragment>
          ))}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </h1>
  );
}

export function Page({ title, lede, children, extra }) {
  const path = usePathname();
  const i = Math.max(0, PAGES.findIndex((p) => href(p) === path));
  const page = PAGES[i];
  const c = page.cover;
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  useEffect(() => { // land at the top of a new page, or at its #anchor
    const root = document.getElementById("bg-root"); if (!root) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView(); else root.scrollTop = 0;
  }, [path]);
  return (
    <>
      {c && (
        <header className={`bg-cover${c.full ? " full" : ""}`} style={{ background: c.bg, color: c.fg }}>
          <CoverArt c={c} />
          {c.full && (
            <div className="bg-cover-top" style={{ justifyContent: "flex-end" }}>
              <span style={{ opacity: .8, textAlign: "right" }}>{BYLINE}<br />{UPDATED}</span>
            </div>
          )}
          {!c.full && page.group && <div className="bg-cover-group">{page.group}</div>}
          <RevealTitle key={page.slug} className="bg-h1" text={page.coverTitle || title} />
        </header>
      )}
      <div className="bg-page">
        {lede && (
          <section id="overview" className="bg-sec bg-over bg-reveal" style={{ borderTop: 0 }}>
            <div className="bg-over-label">Overview</div>
            <p className="bg-lede">{lede}</p>
            {extra && <div className="bg-sec-body" style={{ marginBottom: 0 }}>{extra}</div>}
          </section>
        )}
        {children}
        <nav className="bg-pn">
          {prev ? <Link href={href(prev)}><strong>{prev.title}</strong><span className="arr" style={{ "--dx": -1 }}><span>←</span><span>←</span></span></Link> : <div />}
          {next ? <Link href={href(next)} className="next"><strong>{next.title}</strong><span className="arr" style={{ "--dx": 1 }}><span>→</span><span>→</span></span></Link> : <div />}
        </nav>
      </div>
    </>
  );
}

// where an element sits in the layout, ignoring the reveal's translateY on it and its parents
function layTop(el) {
  let t = el.getBoundingClientRect().top;
  for (let n = el; n && n.id !== "bg-root"; n = n.parentElement) {
    const tr = getComputedStyle(n).transform;
    if (tr && tr !== "none") { const m = tr.match(/matrix\(([^)]+)\)/); if (m) t -= parseFloat(m[1].split(",")[5]) || 0; }
  }
  return t;
}
// Gleam-style tile: grey, 20px padding, content centred, small caption inside at the bottom left.
export function Tile({ cap, children, big, bg, dark, className = "", style, inStyle }) {
  return (
    <div className={`bg-t${big ? " big" : ""}${dark ? " dark" : ""} ${className}`} style={{ background: bg, ...style }}>
      <div className="bg-t-in" style={inStyle}>{children}</div>
      {cap && <div className="bg-t-cap">{cap}</div>}
    </div>
  );
}
// Gleam's image rhythm: one full-width, then halves, then thirds.
export function Mosaic({ items }) {
  const R = { full: "2 / 1", half: "3 / 2", third: "4 / 5" }, PER = { full: 1, half: 2, third: 3, row: 3 };
  const rows = [];
  items.forEach((it) => { const last = rows[rows.length - 1]; if (last && last[0][1] === it[1] && last.length < PER[it[1]]) last.push(it); else rows.push([it]); });
  return (
    <div className="bg-mosaic-rows bg-rows">
      {rows.map((row, r) => (
        row[0][1] === "row" ? (
          // a row of images at one height, widths from their own ratios (as laid out on the boards)
          <div key={r} style={{ display: "flex", gap: 8 }}>
            {row.map(([src, , alt, pos, ratio]) => {
              const [w, h] = ratio.split("/").map(Number);
              return <figure key={src} style={{ flex: `${w / h} 1 0`, aspectRatio: ratio, margin: 0, minWidth: 0 }}><img src={src} alt={alt || ""} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", borderRadius: 4, objectPosition: pos || undefined }} /></figure>;
            })}
          </div>
        ) :
        <div key={r} className="bg-mosaic">
          {row.map(([src, size, alt, pos, ratio]) => (
            <figure key={src + size} className={`m-${size}`} style={{ aspectRatio: ratio || R[size] }}>
              <img src={src} alt={alt || ""} loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

// Two-column section, as on Gleam: serif label left, grey copy right (numbered list under it), visuals below.
export function Sec({ id, title, children, intro, items }) {
  return (
    <section id={id} className="bg-sec bg-reveal">
      <div className="bg-sec-head">
        <h2 className="bg-h2">{title}</h2>
        <div>
          {[].concat(intro || []).map((t, i) => <p key={i} className="bg-p">{t}</p>)}
          {items && <ItemList items={items} />}
        </div>
      </div>
      {children && <div className="bg-sec-body">{children}</div>}
    </section>
  );
}
function ItemList({ items }) {
  return (
    <div className="bg-items">
      {items.map(([t, d], i) => (
        <div key={t} className="bg-item"><span className="bg-num">{String(i + 1).padStart(2, "0")}</span><div><b>{t}</b><p>{d}</p></div></div>
      ))}
    </div>
  );
}
// Numbered list on its own, in the right column
export function Items({ items }) {
  return <div className="bg-sec-head" style={{ padding: 0 }}><div /><ItemList items={items} /></div>;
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
