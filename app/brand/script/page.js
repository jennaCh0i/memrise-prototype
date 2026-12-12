"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SCRIPT } from "./notes";
import { scriptLink } from "./link";

// Speaker script: open in its own window. While /brand is presenting (nav collapsed) in another window
// of the same browser, the slides announce where they are and this page follows along.
// pace: about 140 spoken words a minute, plus a beat for each slide change
const secsFor = (say) => (say.trim().split(/\s+/).length / 140) * 60 + 0.8;
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, "0")}`;
const FLAT = (() => {
  const out = []; let n = 0, t = 0;
  SCRIPT.forEach((p) => {
    const seen = {};
    p.slides.forEach((s) => { const i = seen[s.sec] || 0; seen[s.sec] = i + 1; out.push({ ...s, n: ++n, i, slug: p.slug, page: p.page, at: t }); t += secsFor(s.say); });
  });
  return out;
})();
const TOTAL = FLAT.length ? FLAT[FLAT.length - 1].at + secsFor(FLAT[FLAT.length - 1].say) : 0;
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
  const curRef = useRef(cur); curRef.current = cur;
  const linkRef = useRef(null);

  useEffect(() => {
    try { const s = +localStorage.getItem("memrise-script-size"); if (s >= 16 && s <= 34) setSize(s); } catch {}
    document.title = "Speaker script · memrise";
    const link = scriptLink((d) => {
      if (d.type !== "slide") return;
      setLinked(true);
      if (!followRef.current) return;
      const k = find(d.slug, d.sec, d.i);
      if (k >= 0) setCur(k);
    });
    linkRef.current = link;
    link.send({ type: "ask" });
    const t = setInterval(() => link.send({ type: "ask" }), 4000);
    return () => { clearInterval(t); link.close(); linkRef.current = null; };
  }, []);

  useEffect(() => { try { localStorage.setItem("memrise-script-size", String(size)); } catch {} }, [size]);

  // keep the current slide in view
  useEffect(() => { refs.current[cur]?.scrollIntoView({ block: "center", behavior: "smooth" }); }, [cur]);

  // moving here (arrows or a click) moves the slides window too, unless paused
  const move = (k) => {
    k = Math.max(0, Math.min(FLAT.length - 1, k));
    setCur(k);
    const s = FLAT[k];
    if (followRef.current) linkRef.current?.send({ type: "goto", slug: s.slug, sec: s.sec, i: s.i });
  };
  const moveRef = useRef(move); moveRef.current = move;
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowDown", "PageDown", "ArrowRight", " "].includes(e.key)) { e.preventDefault(); moveRef.current(curRef.current + 1); }
      if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); moveRef.current(curRef.current - 1); }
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
        <div className="spk-now">Slide <b>{now.n}</b> of {FLAT.length} · {now.page} · <b>{clock(now.at)}</b> of about {clock(TOTAL)}</div>
        <div className="spk-tools">
          <span className={`spk-dot${linked && follow ? " on" : ""}`}>
            {linked ? (follow ? "Linked to the slides" : "Paused") : "Not linked yet: reload the slides window"}
          </span>
          <button onClick={() => setFollow((f) => !f)}>{follow ? "Pause" : "Link again"}</button>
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
                <article key={k} ref={(el) => (refs.current[k] = el)} className={`spk-slide${k === cur ? " on" : ""}`} onClick={() => move(k)}>
                  <div className="spk-meta"><span className="spk-n">{s.n}</span>{s.label}<span className="spk-at">{clock(s.at)}</span></div>
                  <p>{s.say}</p>
                </article>
              );
            })}
          </section>
        ))}
        <p className="spk-foot">Open the slides in another window of this same browser and collapse the nav. Press ↑ ↓ in either window: the other one follows.</p>
      </main>
    </div>
  );
}
