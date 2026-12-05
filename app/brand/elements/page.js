"use client";
import { Page, Sec, Fig } from "../kit";
import Icon from "@/components/Icons";

// The bubble tail, drawn the way it appears in the lesson header curve and the cards.
const TAIL = "M0 0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420V200H0Z";
const ICONS = ["home", "lessons", "cards", "chat", "mic", "play", "plus", "check", "send", "lock", "back", "next"];

export default function Elements() {
  return (
    <Page title="Brand elements" lede="A small kit: one shape, a hand-drawn line, real people, and a quiet set of icons. Used sparingly, they make anything feel like Memrise.">
      <Sec id="bubble" title="The bubble tail" intro="The tail of the logo’s speech bubble is the brand’s signature shape. It cuts into photos, holds headlines and turns cards into things people say.">
        <div className="bg-grid g2">
          <figure className="bg-fig"><div className="bg-tile" style={{ background: "var(--plum)", padding: "48px 0 0" }}>
            <svg viewBox="0 0 420 200" style={{ display: "block", width: "100%" }}><path d={TAIL} fill="#FFCF00" /></svg>
          </div><figcaption className="bg-cap">the curve · lesson headers and cards</figcaption></figure>
          <figure className="bg-fig"><div className="bg-tile" style={{ background: "#f3f2ec", padding: 32, display: "grid", gap: 14 }}>
            {[["#FFCF00", "커피 한 잔 주세요."], ["#E1B3E3", "포장이요!"], ["#430B27", "네, 잠시만요."]].map(([c, t], i) => (
              <div key={t} style={{ justifySelf: i === 2 ? "end" : "start", position: "relative" }}>
                <div style={{ background: c, color: i === 2 ? "#FEFFF8" : "#430B27", padding: "14px 20px", borderRadius: 20, fontFamily: "var(--ko)", fontSize: 20 }}>{t}</div>
                <svg width="28" height="16" viewBox="0 0 28 16" style={{ position: "absolute", top: "100%", [i === 2 ? "right" : "left"]: 22, transform: i === 2 ? "scaleX(-1)" : undefined }}><path d="M0 0H28C18 0 9 4 0 16Z" fill={c} /></svg>
              </div>
            ))}
          </div><figcaption className="bg-cap">bubbles · flash cards and chat</figcaption></figure>
        </div>
        <div className="bg-grid g3">
          <Fig src="/brand/poster-02.webp" cap="the tail cutting into a photo" />
          <Fig src="/brand/poster-13.webp" cap="bubbles as graphic shapes" />
          <Fig src="/brand/poster-06.webp" cap="the tail as a frame" />
        </div>
      </Sec>

      <Sec id="marks" title="Hand-drawn marks" intro="Circles, underlines, brackets and arrows — like a teacher’s pen on a page. They point at the one word that matters. One or two per layout, never more.">
        <div className="bg-grid g3">
          <Fig src="/brand/poster-04.webp" cap="underline · Memorize it." />
          <Fig src="/brand/poster-08.webp" cap="brackets and loops" />
          <Fig src="/brand/poster-14.webp" cap="arrow and squiggle" />
        </div>
      </Sec>

      <Sec id="photography" title="Photography" intro="Real people mid-conversation: laughing, ordering, explaining. Warm daylight, candid framing, no stock smiles at the camera. Faces and voices are the visual signature — never mascots.">
        <div className="bg-grid g3">
          <Fig src="/brand/poster-03.webp" cap="mid-laugh, close" />
          <Fig src="/brand/poster-07.webp" cap="in the city, in motion" />
          <Fig src="/brand/billboard-10.webp" cap="friends, mid-laugh" ratio="801 / 1200" pos="78% center" />
        </div>
      </Sec>

      <Sec id="iconography" title="Iconography" intro="24 × 24 filled glyphs with soft corners — no strokes anywhere in the UI. Plum on light, cream on dark.">
        <div className="bg-grid g4 keep2">
          {[["#f3f2ec", "var(--plum)"], ["var(--plum)", "var(--paper)"]].map(([bg, fg], k) => (
            <div key={k} className="bg-tile pad" style={{ background: bg, gridColumn: "span 2", display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 22, justifyItems: "center" }}>
              {ICONS.map((n) => <span key={n} style={{ color: fg }} title={n}><Icon name={n} size={32} /></span>)}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="corners" title="Corners" intro="iOS continuous corners — 100% smoothing — on every card, button and photo. Pills for actions, 20px for cards, 30px+ for big surfaces.">
        <div className="bg-grid g3">
          {[["Pill", 999, 64], ["Card · 20", 20, 140], ["Sheet · 30", 30, 140]].map(([l, r, h]) => (
            <figure key={l} className="bg-fig"><div className="bg-tile pad" style={{ display: "grid", placeItems: "center", minHeight: 200 }}>
              <div style={{ width: "80%", height: h, borderRadius: r, background: "var(--yellow)" }} />
            </div><figcaption className="bg-cap">{l}</figcaption></figure>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
