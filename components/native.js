"use client";
// Pieces shared by the screens that mirror the iPhone app's native SwiftUI pages
// (flash card lessons, menu rush, word relay). Same colours, bubble curve, type and motion as the Xcode app:
//   • FAIRE Octave for headings, DM Sans lowercase at -2% tracking, Columba (Faustina stand-in) for numbers
//   • every bubble uses the lessons-page tail: drops a third of the way in, then sweeps up to the right
//   • no SF Pro / SF Symbols: icons are drawn here
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/ui";
import { usePhone } from "@/components/Phone";

export const N = {
  plum: "#430b27", pageBG: "#f6f5f2", khaki: "#e1ded1", khakiLight: "#eceae2", ash: "#6f6a64", ashDark: "#5a5550",
  charcoal: "#2b2b2b", tomato: "#ec4e32", tomatoDeep: "#c93a20", yellow: "#ffcf00", lilac: "#e1b3e3", blue: "#b1c2fa", paper: "#fefff8",
};
// Springs (SwiftUI .spring(response 0.42, damping 0.84) ≈ this overshoot curve) and the Memrise signature curve.
export const SPRING = "cubic-bezier(.34, 1.28, .64, 1)";
export const SETTLE = "cubic-bezier(.5, 0, .1, 1)";

export const dm = (size, weight = 400) => ({ fontFamily: "var(--dm)", fontSize: size, fontWeight: weight, letterSpacing: "-0.02em", lineHeight: 1.3 });
export const serif = (size) => ({ fontFamily: "var(--serif)", fontSize: size, fontWeight: 400, letterSpacing: "-0.014em", lineHeight: 1.1 });
export const ko = (size, weight = 700) => ({ fontFamily: "var(--ko)", fontSize: size, fontWeight: weight, lineHeight: 1.25 });
export const num = (size) => ({ fontFamily: "var(--columba)", fontSize: size, fontWeight: 400, lineHeight: 1, fontVariantNumeric: "tabular-nums" });

// The app's bubble path (BubbleShape in the Swift code): the lessons-page curve, scaled to w × h.
export function bubbleD(w, h, corner = 30, tail = 34) {
  const r = Math.min(corner, w / 2), b = h - tail, kx = w / 420, ky = tail / 93.333;
  const P = (x, y) => `${(x * kx).toFixed(2)} ${(b + y * ky).toFixed(2)}`;
  return `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${b - r}A${r} ${r} 0 0 1 ${w - r} ${b}` +
    `L${P(364.532, 0)}C${P(288.026, 0)} ${P(218.728, 24.624)} ${P(130.675, 93.333)}` +
    `L${P(130.675, 7.779)}C${P(130.675, 2.594)} ${P(127.783, 0)} ${P(120.565, 0)}` +
    `L${r} ${b}A${r} ${r} 0 0 1 0 ${b - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
}

function useSize(ref, init) {
  const [size, setSize] = useState(init || { w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    setSize({ w: el.offsetWidth, h: el.offsetHeight });
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

// A box with the bubble drawn behind its content. `flip` points the tail the other way (your chat bubbles).
export function Bubble({ fill, stroke, corner = 30, tail = 34, flip, style, className, children, shadow, ...rest }) {
  const ref = useRef(null);
  const { w, h } = useSize(ref);
  return (
    <div ref={ref} className={className} style={{ position: "relative", ...style }} {...rest}>
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true"
          style={{ position: "absolute", inset: 0, overflow: "visible", transform: flip ? "scaleX(-1)" : undefined, filter: shadow, pointerEvents: "none" }}>
          <path d={bubbleD(w, h, corner, tail)} fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : 0} style={{ transition: "fill .35s ease" }} />
        </svg>
      )}
      <div style={{ position: "relative", height: "100%" }}>{children}</div>
    </div>
  );
}

// ---------- icons (soft, rounded, like the tab bar) ----------
export const ArrowIcon = ({ left, size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: left ? "scaleX(-1)" : undefined, flex: "none" }}>
    <path d="M1.3 8h13.4M9.3 2.9 14.7 8l-5.4 5.1" />
  </svg>
);
export const FlashcardsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ flex: "none" }}>
    <defs><mask id="fc-gap"><rect width="18" height="18" fill="#fff" /><path d="M4 5h6a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H8L3.2 17v-3.1A3 3 0 0 1 1 11V8a3 3 0 0 1 3-3z" fill="none" stroke="#000" strokeWidth="3" /></mask></defs>
    <rect x="5" y="1" width="12" height="10" rx="3" fill="currentColor" transform="rotate(8 11 6)" mask="url(#fc-gap)" />
    <path d="M4 5h6a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H8L3.2 17v-3.1A3 3 0 0 1 1 11V8a3 3 0 0 1 3-3z" fill="currentColor" />
  </svg>
);
export const ListIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true" style={{ flex: "none" }}>
    {[3, 8.5, 14].map((y) => <g key={y}><rect x="1" y={y - 1.5} width="3.4" height="3.4" rx="1.2" /><rect x="6.5" y={y - 1} width="10.5" height="2.4" rx="1.2" /></g>)}
  </svg>
);

// ---------- page shell: back circle + centred title, like GamePage / LessonView ----------
export function BackCircle({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Back" className="press"
      style={{ width: 44, height: 44, borderRadius: 22, background: N.khakiLight, display: "grid", placeItems: "center", color: N.charcoal, flex: "none" }}>
      <ArrowIcon left size={18} />
    </button>
  );
}

export function NativePage({ bg = N.pageBG, title, titleColor = N.plum, back, children }) {
  const router = useRouter();
  const { height } = usePhone();
  return (
    <Screen bg={bg} height={height}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", paddingTop: 54, paddingBottom: 30, transition: "background .4s ease", background: bg }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 22px 0", flex: "none" }}>
          <BackCircle onClick={() => router.push(back)} />
          <div role="heading" aria-level={1} style={{ ...serif(22), color: titleColor }}>{title}</div>
          <span style={{ width: 44 }} />
        </div>
        {children}
      </div>
    </Screen>
  );
}

// A pill button (GameButton in the Swift code).
export function Pill({ label, kind = "primary", onClick, style }) {
  const primary = kind === "primary";
  return (
    <button onClick={onClick} className="press"
      style={{ width: "100%", minHeight: 54, borderRadius: 999, display: "grid", placeItems: "center", textAlign: "center", background: primary ? N.plum : "transparent", boxShadow: primary ? "none" : `inset 0 0 0 1.5px ${N.plum}40`, color: primary ? N.paper : N.plum, ...dm(17, 500), ...style }}>
      {label}
    </button>
  );
}

// Player photos for the games. Sam has no photo: the initial on Memrise blue.
export const PLAYERS = {
  you: { name: "you", photo: "/images/players/you.jpg" },
  mina: { name: "mina", photo: "/images/players/mina.jpg" },
  lea: { name: "léa", photo: "/images/players/lea.jpg" },
  sam: { name: "sam" },
};
export function PlayerPhoto({ p, size = 40, ring }) {
  const s = { width: size, height: size, borderRadius: size / 2, flex: "none", boxShadow: ring, overflow: "hidden" };
  return p.photo
    ? <img src={p.photo} alt="" style={{ ...s, objectFit: "cover", display: "block" }} />
    : <span aria-hidden="true" style={{ ...s, background: N.blue, color: N.plum, display: "grid", placeItems: "center", ...serif(size * 0.5), lineHeight: 1 }}>{p.name[0]}</span>;
}

// Counts up/down smoothly when a number changes (contentTransition(.numericText) stand-in).
export function Num({ n, size, style }) {
  const [shown, setShown] = useState(n);
  const [bump, setBump] = useState(0);
  useEffect(() => { if (n !== shown) { setShown(n); setBump((b) => b + 1); } }, [n, shown]);
  return <span key={bump} className={bump ? "num-roll" : undefined} style={{ ...num(size), display: "inline-block", ...style }}>{shown}</span>;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
