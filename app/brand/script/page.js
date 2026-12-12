"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SCRIPT } from "./notes";

// Speaker script: open in its own window. While /brand is presenting (nav collapsed) in another window
// of the same browser, the slides announce where they are and this page follows along.
const FLAT = (() => {
  const out = []; let n = 0;
  SCRIPT.forEach((p) => {
    const seen = {};
    p.slides.forEach((s) => { const i = seen[s.sec] || 0; seen[s.sec] = i + 1; out.push({ ...s, n: ++n, i, slug: p.slug, page: p.page }); });
  });
  return out;
})();
const find = (slug, sec, i) => {
  const same = FLAT.filter((s) => s.slug === slug && s.sec === sec);
  if (!same.length) return -1;
  return FLAT.indexOf(same[Math.min(i || 0, same.length - 1)]);
};

export default function Script() {
  const [cur, setCur] = useState(0);
  const [follow, setFollow] = useState(true);
  const [linked, setLinked] = useState(false);
  const [size, setSize] = useState(22);
  const refs = useRef([]);
  const followRef = useRef(follow); followRef.current = follow;

  useEffect(() => {
    try { const s = +localStorage.getItem("memrise-script-size"); if (s >= 16 && s <= 34) setSize(s); } catch {}
    document.title = "Speaker script · memrise";
    if (typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel("memrise-brand-script");
    ch.onmessage = (e) => {
      const d = e.data || {};
      if (d.type !== "slide") return;
      setLinked(true);
      if (!followRef.current) return;
      const k = find(d.slug, d.sec, d.i);
      if (k >= 0) setCur(k);
    };
    ch.postMessage({ type: "ask" });
    const t = setInterval(() => ch.postMessage({ type: "ask" }), 4000);
    return () => { clearInterval(t); ch.close(); };
  }, []);

  useEffect(() => { try { localStorage.setItem("memrise-script-size", String(size)); } catch {} }, [size]);

  // keep the current slide in view, a little above the middle
  useEffect(() => { refs.current[cur]?.scrollIntoView({ block: "center", behavior: "smooth" }); }, [cur]);

  // ↑ / ↓ in this window move through the script by hand
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") { e.preventDefault(); setCur((c) => Math.min(FLAT.length - 1, c + 1)); }
      if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") { e.preventDefault(); setCur((c) => Math.max(0, c - 1)); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pages = useMemo(() => SCRIPT.map((p) => ({ ...p, items: FLAT.filter((s) => s.slug === p.slug) })), []);
  const now = FLAT[cur];

  return (
    <div className="spk-root" style={{ "--spk-size": size + "px" }}>
      <header className="spk-top">
        <div className="spk-title"><span className="bg-wordmark">memrise</span><span>Speaker script</span></div>
        <div className="spk-now">Slide <b>{now.n}</b> of {FLAT.length} · {now.page}</div>
        <div className="spk-tools">
          <span className={`spk-dot${linked && follow ? " on" : ""}`} title={linked ? "Connected to the slides" : "Open /brand in this browser and collapse the nav"}>
            {linked ? (follow ? "Following slides" : "Paused") : "Waiting for slides"}
          </span>
          <button onClick={() => setFollow((f) => !f)}>{follow ? "Pause" : "Follow"}</button>
          <button onClick={() => setSize((s) => Math.max(16, s - 2))} aria-label="Smaller text">A−</button>
          <button onClick={() => setSize((s) => Math.min(34, s + 2))} aria-label="Larger text">A+</button>
        </div>
      </header>
      <main className="spk-list">
        {pages.map((p) => (
          <section key={p.slug || "intro"}>
            <h2>{p.page}</h2>
            {p.items.map((s) => {
              const k = s.n - 1;
              return (
                <article key={k} ref={(el) => (refs.current[k] = el)} className={`spk-slide${k === cur ? " on" : ""}`} onClick={() => setCur(k)}>
                  <div className="spk-meta"><span className="spk-n">{s.n}</span>{s.label}</div>
                  <p>{s.say}</p>
                </article>
              );
            })}
          </section>
        ))}
        <p className="spk-foot">Open the slides in another window of this browser, collapse the nav, and use ↑ ↓. This script follows along. Here, ↑ ↓ also move through the script by hand.</p>
      </main>
    </div>
  );
}
