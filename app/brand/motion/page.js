"use client";
import { useEffect, useState } from "react";
import { Page, Sec, Mark } from "../kit";
import { BrandIcon } from "../board";
import { LogoReveal } from "@/components/Splash";

// Laid out like joisti.com/gleam/motion (Overview · Principles · Curve · In use · Do and don't),
// in Memrise's own motion: one smooth curve, soft landings, nothing snaps.
const CURVE = [0.5, 0, 0.1, 1];
const CSS = `cubic-bezier(${CURVE.join(", ")})`;
const COPY = {
  CSS: `transition-timing-function: ${CSS};\n/* fast 200ms · base 400ms · slow 700ms */`,
  "After Effects": "Easy Ease, then in the Speed Graph: outgoing influence 50%, incoming influence 90%. Fast 6f · base 12f · slow 21f at 30 fps.",
  Framer: `transition={{ ease: [${CURVE.join(", ")}], duration: 0.4 }}`,
};

const PRINCIPLES = [
  ["Like a conversation", "Every move answers something: a word arriving, a card turning over, a room opening. Nothing moves on its own."],
  ["Soft, never snappy", "A gentle lift and a long, smooth landing, like the curve of the bubble's tail. No bounce, no jolt."],
  ["One curve, everywhere", "The splash, a sheet, a toggle: the same kind of moment always moves the same way."],
];

const RULES = [
  ["Purpose", "Move things to show where they came from or where they went.", "Animate just to decorate."],
  ["Timing", "Quick for taps, slow only for the moments that matter, like the splash.", "Make anyone wait for an animation before they can speak."],
  ["Feel", "Ease in and settle softly, on the signature curve.", "Snap, overshoot or spring past the mark."],
  ["Comfort", "Respect the reduced motion setting: fade instead of move.", "Spin, flash or shake large areas of the screen."],
];

// The signature curve, drawn on a 10 × 10 grid, with a dot riding it on a loop.
function CurveTile() {
  const P = (x, y) => [40 + x * 320, 360 - y * 320];
  const [x0, y0] = P(0, 0), [x1, y1] = P(CURVE[0], CURVE[1]), [x2, y2] = P(CURVE[2], CURVE[3]), [x3, y3] = P(1, 1);
  const d = `M${x0} ${y0} C${x1} ${y1} ${x2} ${y2} ${x3} ${y3}`;
  return (
    <div className="bg-t mo-curve-tile">
      <svg viewBox="0 0 400 400" className="mo-curve" aria-label={`Signature curve, ${CSS}`}>
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} stroke="#fff" strokeWidth="2">
            <line x1={40 + i * 32} y1="40" x2={40 + i * 32} y2="360" />
            <line x1="40" y1={40 + i * 32} x2="360" y2={40 + i * 32} />
          </g>
        ))}
        <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#b9b9b9" strokeWidth="1.5" />
        <line x1={x3} y1={y3} x2={x2} y2={y2} stroke="#b9b9b9" strokeWidth="1.5" />
        <path d={d} fill="none" stroke="#111" strokeWidth="2.5" />
        <circle cx={x1} cy={y1} r="5" fill="#111" />
        <circle cx={x2} cy={y2} r="5" fill="#111" />
        <rect x={x3 - 7} y={y3 - 7} width="14" height="14" rx="3" fill="#4F002B" transform={`rotate(45 ${x3} ${y3})`} />
        <circle r="9" fill="#FFC500" stroke="#4F002B" strokeWidth="3" className="mo-curve-dot" style={{ offsetPath: `path("${d}")` }} />
      </svg>
    </div>
  );
}

function CopyFor() {
  const [done, setDone] = useState("");
  return (
    <div className="mo-copy">
      <span>Copy for</span>
      {Object.entries(COPY).map(([k, v]) => (
        <button key={k} onClick={() => { try { navigator.clipboard.writeText(v); } catch (e) {} setDone(k); setTimeout(() => setDone(""), 1200); }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>
          {done === k ? "Copied" : k}
        </button>
      ))}
    </div>
  );
}

// ---------- live demos ----------
function LogoLoop() {
  const [run, setRun] = useState(0);
  useEffect(() => { const t = setInterval(() => setRun((r) => r + 1), 3600); return () => clearInterval(t); }, []);
  return <LogoReveal key={run} style={{ position: "absolute", inset: 0 }} />;
}
const Lines = ({ lines, className }) => (
  <div className={className}>
    {lines.map((l, i) => <span key={i} className="mo-line"><span style={{ "--l": i }}>{l}</span></span>)}
  </div>
);
const HEADS = [["주세요.", "Please."], ["포장이요.", "To go."], ["한 잔 더요.", "One more."]];
const ICONS = ["chat", "book", "calendar", "flame"];
const CARDS = ["/images/hero-takeout.jpg", "/images/hero-subway.jpg", "/images/hero-hair-salon.jpg"];

const DEMOS = [
  ["Logo", "The splash: the bubble rises, the plum closes in, the tomato echo lands. About 2 s.", <LogoLoop key="logo" />],
  ["Headline", "Titles rising line by line.", <Lines key="h" className="mo-head" lines={["More than", "hello."]} />],
  ["Button", "Pressing a button.", <span key="b" className="mo-btn">Start lesson</span>],
  ["Toggle", "Switching on and off.", <span key="t" className="mo-toggle"><span /></span>],
  ["Carousel", "Moving through a set of scenes.", (
    <div key="c" className="mo-car">
      <div className="mo-car-track">{CARDS.map((s) => <img key={s} src={s} alt="" loading="lazy" />)}</div>
      <div className="mo-car-dots"><i /><i /><i /></div>
    </div>
  )],
  ["Sheet", "Asking for a decision.", (
    <div key="s" className="mo-sheet">
      <div className="mo-sheet-card"><b>Ready to speak?</b><span>Hana is waiting in the room.</span><i>Join</i></div>
    </div>
  )],
  ["Wordmark", "Rows of the wordmark, drifting left and right.", (
    <div key="w" className="mo-words">{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--r": i }}>memrise memrise</span>)}</div>
  )],
  ["Pattern", "Bubbles growing and settling in a wave.", (
    <div key="p" className="mo-pattern">{Array.from({ length: 25 }, (_, i) => <span key={i} style={{ "--w": (i % 5) + Math.floor(i / 5) }}><Mark size={30} /></span>)}</div>
  )],
  ["Mark", "The plum rises into the bubble, its curved tail settling softly.", (
    <svg key="m" className="mo-mark" viewBox="0 0 142 142" width="128" height="128" aria-hidden="true">
      <defs><clipPath id="mo-mark-clip"><path d="M0 20.3C0 9.1 9.1 0 20.3 0H121.4C132.6 0 141.7 9.1 141.7 20.3V121.4C141.7 132.6 132.6 141.7 121.4 141.7H20.3C9.1 141.7 0 132.6 0 121.4Z" /></clipPath></defs>
      <g clipPath="url(#mo-mark-clip)">
        <rect width="142" height="142" fill="#FFC500" />
        <g className="mo-mark-rise">
          <path d="M0 70.8561H141.712V160H0Z" fill="#4F002B" />
          <path d="M112.836 70.883C112.06 70.8639 111.276 70.8561 110.484 70.8561C89.5044 70.8561 70.5014 77.5859 46.3552 96.3643V72.9824C46.3552 71.5651 45.5621 70.8561 43.5829 70.8561H110.484H112.897L112.836 70.883Z" fill="#FFC500" />
        </g>
      </g>
    </svg>
  )],
  ["Headlines", "A phrase and its meaning, rising line by line.", (
    <div key="hs" className="mo-heads">{HEADS.map((h, i) => <Lines key={i} className="mo-heads-set" lines={h} />)}</div>
  )],
  ["Icons", "Icons swapping, one turning in as one turns out.", (
    <div key="i" className="mo-icons">{ICONS.map((n, i) => <span key={n} style={{ "--i": i }}><BrandIcon name={n} size={72} /></span>)}</div>
  )],
  ["Progress", "Readiness filling as each scene is done.", (
    <div key="p" className="mo-prog"><span className="mo-prog-l">Ready for Seoul</span><span className="mo-prog-t"><span /></span><span className="mo-prog-n">3 of 5 scenes</span></div>
  )],
];

export default function Motion() {
  const rows = [];
  for (let i = 0; i < DEMOS.length; i += 3) rows.push(DEMOS.slice(i, i + 3));
  return (
    <Page title="Motion" lede="We move on one smooth curve and three timings. Things arrive the way a good answer does: a gentle lift, then a long, soft landing. Nothing snaps, nothing bounces.">
      <Sec id="principles" title="Principles" intro="Three ideas behind every move. Everything else on this page follows from them." items={PRINCIPLES} />

      <Sec id="curve" title="Curve" intro="Our signature curve. Use it for anything that moves, in place of the defaults in your tools.">
        <div className="mo-curve-row">
          <CurveTile />
          <div className="mo-spec">
            <div style={{ color: "var(--ink)" }}>Signature — Soft landing</div>
            <div>{CSS}</div>
            <div className="mo-spec-gap">Fast 200ms · Base 400ms · Slow 700ms</div>
            <div className="mo-spec-gap">Fades take about half as long as the move they go with.</div>
            <CopyFor />
          </div>
        </div>
      </Sec>

      <Sec id="in-use" title="In use" intro="Our logo, and the pieces every screen has, each moving on the signature curve.">
        <div className="mo-rows bg-rows">
          {rows.map((r, k) => (
            <div key={k} className="bg-grid g3 mo-grid">
              {r.map(([t, d, demo]) => (
                <figure key={t} className="mo-moment">
                  <div className="mo-tile">{demo}</div>
                  <figcaption><div>{t}</div><div>{d}</div></figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="do-dont" title="Do and don’t" intro="A few rules that keep motion feeling like Memrise.">
        <div className="mo-rules">
          {RULES.map(([t, d, n]) => (
            <div key={t} className="mo-pair">
              <div className="mo-pair-t">{t}</div>
              <div className="mo-do"><span>Do</span><p>{d}</p></div>
              <div className="mo-dont"><span>Don’t</span><p>{n}</p></div>
            </div>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
