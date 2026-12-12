"use client";
import { useEffect, useState } from "react";
import { Page, Sec, Fig, Mark, Lockup } from "../kit";
import { LogoReveal } from "@/components/Splash";

const center = { display: "grid", placeItems: "center", minHeight: 300, padding: 32 };
const MISUSE = [
  ["Don’t recolor the mark", { filter: "hue-rotate(140deg)" }],
  ["Don’t stretch or squash it", { transform: "scaleX(1.45)" }],
  ["Don’t rotate it", { transform: "rotate(-18deg)" }],
  ["Don’t add effects", { filter: "drop-shadow(6px 8px 0 #222)" }],
];

// The logo reveal from the app's splash, replayed on a loop (live vectors, same code as the app).
function LogoLoop({ style }) {
  const [run, setRun] = useState(0);
  useEffect(() => { const t = setInterval(() => setRun((r) => r + 1), 3600); return () => clearInterval(t); }, []);
  return <LogoReveal key={run} style={style} />;
}

function AppIcon({ size, dark }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.225, background: dark ? "#2a2a28" : "#F3F4EF", display: "grid", placeItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,.18)" }}>
      <Mark size={size * 0.62} bottom={dark ? "#EC4E32" : "#4F002B"} />
    </div>
  );
}

export default function Logo() {
  return (
    <Page title="Logo" lede="The speech-bubble mark. Its tail is the shape carried throughout the app — in cards, headers and posters.">
      <Sec id="mark" title="Mark" intro="Yellow bubble over plum — and the reversed version, yellow over tomato, for dark backgrounds.">
        <div className="bg-grid g3">
          <figure className="bg-fig"><div className="bg-tile" style={center}><Mark size={160} /></div><figcaption className="bg-cap">mark · on cream</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Mark size={160} bottom="#EC4E32" /></div><figcaption className="bg-cap">mark · on plum</figcaption></figure>
          <Fig src="/brand/logo-construction.webp" cap="mark · construction grid" />
        </div>
      </Sec>

      <Sec id="origin" title="Origin" intro="The mark sits over the lowercase m of the wordmark: a letter that becomes a speech bubble.">
        <div className="bg-grid"><Fig src="/brand/logo-origin.webp" cap="the m, and the bubble that grows out of it" /></div>
      </Sec>

      <Sec id="lockups" title="Lockups" intro="Mark + wordmark. Horizontal is the primary lockup; stacked is for square and narrow spaces — app icon context, splash, social.">
        <div className="bg-grid g2">
          <figure className="bg-fig"><div className="bg-tile" style={center}><Lockup size={88} /></div><figcaption className="bg-cap">horizontal · on cream</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Lockup size={88} dark /></div><figcaption className="bg-cap">horizontal · on plum</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={center}><Lockup size={120} stacked /></div><figcaption className="bg-cap">stacked · on cream</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Lockup size={120} stacked dark /></div><figcaption className="bg-cap">stacked · on plum</figcaption></figure>
        </div>
      </Sec>

      <Sec id="clear-space" title="Clear space" intro="Keep the marked area around each lockup free of other elements. The unit is the height of the bubble’s top half.">
        <div className="bg-grid g2">
          <Fig src="/brand/clearspace-h.webp" cap="horizontal · clear space" />
          <Fig src="/brand/clearspace-s.webp" cap="stacked · clear space" />
        </div>
      </Sec>

      <Sec id="scale" title="Scale" intro="The mark holds up from 128px down to 24px. Below 24px, use the mark alone — never the wordmark.">
        <div className="bg-tile" style={{ marginTop: 24, padding: "40px 32px", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "clamp(16px, 4vw, 48px)", flexWrap: "wrap" }}>
          {[128, 96, 64, 48, 32, 24].map((s) => (
            <div key={s} style={{ display: "grid", justifyItems: "center", gap: 10 }}><Mark size={s} /><span className="bg-cap" style={{ margin: 0 }}>{s}px</span></div>
          ))}
        </div>
      </Sec>

      <Sec id="app-icon" title="App icon" intro="The mark, alone, in the iOS rounded square — yellow over plum on cream, so it reads at every size and in dark mode.">
        <div className="bg-grid g3">
          <figure className="bg-fig"><div className="bg-tile" style={{ ...center, background: "linear-gradient(160deg, #b1c2fa, #e1b3e3)" }}>
            <div style={{ display: "grid", justifyItems: "center", gap: 10 }}><AppIcon size={140} /><span style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>Memrise</span></div>
          </div><figcaption className="bg-cap">on the home screen</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={{ ...center, background: "#1d1c1b" }}>
            <div style={{ display: "flex", gap: 22, alignItems: "flex-end" }}>{[120, 76, 48].map((s) => <AppIcon key={s} size={s} dark />)}</div>
          </div><figcaption className="bg-cap">sizes · dark mode</figcaption></figure>
          <Fig src="/brand/screens/01-onboarding-welcome.webp" cap="first open — the welcome screen" bg="#f3f4ef" />
        </div>
      </Sec>

      <Sec id="motion" title="Logo animation & splash" intro="The mark builds itself: the yellow bubble rises out of a full plum screen, then the plum closes in to the app icon with a tomato echo behind it, and lands on cream. It plays once every time the app opens, then fades into the first screen.">
        <div className="bg-grid g3">
          <figure className="bg-fig" style={{ gridColumn: "span 2" }}>
            <div className="bg-tile" style={{ aspectRatio: "16 / 10", background: "#f3f4ef" }}><LogoLoop style={{ position: "absolute", inset: 0 }} /></div>
            <figcaption className="bg-cap">logo animation · about 2 seconds, on a loop here</figcaption>
          </figure>
          <figure className="bg-fig">
            <div className="bg-phone-tile" style={{ height: "100%" }}><div className="bg-phone" style={{ width: "min(100%, 230px)", lineHeight: 0 }}><div style={{ aspectRatio: "420 / 912", borderRadius: 36, overflow: "hidden", background: "#f6f4f0" }}><LogoLoop /></div></div></div>
            <figcaption className="bg-cap">splash screen · first open, before the welcome screen</figcaption>
          </figure>
        </div>
      </Sec>

      <Sec id="misuse" title="Misuse" intro="The mark is a fixed drawing. Keep its colors, proportions and orientation.">
        <div className="bg-grid g4 keep2">
          {MISUSE.map(([l, st]) => (
            <figure key={l} className="bg-fig">
              <div className="bg-tile" style={{ ...center, minHeight: 200, position: "relative" }}>
                <div style={st}><Mark size={96} /></div>
                <span style={{ position: "absolute", top: 14, right: 14, width: 26, height: 26, borderRadius: 13, background: "var(--tomato)", color: "#fff", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 600 }}>✕</span>
              </div>
              <figcaption className="bg-cap">{l}</figcaption>
            </figure>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
