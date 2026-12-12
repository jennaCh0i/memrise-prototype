"use client";
import { Page, Sec, Tile } from "../kit";

const HELLOS = [["arabic", "مرحبا"], ["italian", "Ciao"], ["japanese", "こんにちは"], ["english", "Hello"], ["korean", "안녕하세요"], ["french", "Bonjour"]];
const cream = { background: "transparent", borderRadius: 4, width: "100%", height: "100%", display: "grid", placeItems: "center", padding: 24 };
function Supporting() {
  return (
    <div style={cream}>
      <div style={{ position: "relative", fontFamily: "var(--serif)", fontSize: "clamp(16px, 1.8vw, 26px)", color: "#1c1b1a", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
        <svg viewBox="0 0 120 50" style={{ position: "absolute", left: "7%", top: "-1.6em", width: "2.6em", overflow: "visible" }} fill="none" stroke="#1c1b1a" strokeWidth="2.2" strokeLinecap="round"><path d="M2 40C20 30 30 24 40 22c6-1 6 10-1 9s-3-12 8-12c18 0 40-2 70-18" /></svg>
        Seriously. You can go past <span style={{ position: "relative" }}>‘gracias’.
          <svg viewBox="0 0 120 20" preserveAspectRatio="none" style={{ position: "absolute", left: 0, right: 0, top: "100%", width: "100%", height: ".45em" }} fill="none" stroke="#1c1b1a" strokeLinecap="round"><path d="M2 6C40 3 80 3 118 5" strokeWidth="2.4" /><path d="M10 12C45 10 75 10 106 12" strokeWidth="1.6" /><path d="M20 17C50 16 70 16 96 17" strokeWidth="1.2" /></svg>
        </span>
      </div>
    </div>
  );
}
function Hellos() {
  return (
    <div style={cream}>
      <div style={{ display: "grid", gridTemplateColumns: "auto auto", columnGap: 40, rowGap: 2, alignItems: "center" }}>
        {HELLOS.map(([l, w]) => [
          <span key={l} style={{ fontSize: 12, color: "#8a8a8a" }}>{l}</span>,
          <span key={w} style={{ fontFamily: /[a-z]/i.test(w) ? "var(--serif)" : "var(--ko)", fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: 1.15, color: "#4F002B", justifySelf: "center", fontWeight: /[a-z]/i.test(w) ? 400 : 500 }}>{w}</span>,
        ])}
      </div>
    </div>
  );
}

export default function Language() {
  return (
    <Page title="Language" lede="How we write is part of how we teach. Memrise sounds like someone who believes you can do it: warm, direct, and never cold about your goal. Same lessons, two voices, and one line that sums it up.">
      <Sec id="voice" title="Voice" intro="Learners pick a voice in onboarding and can switch any time in Profile › Tone. Both teach the same thing; they just talk to you differently.">
        <div className="bg-grid g2">
          <div className="bg-card" style={{ background: "var(--plum)" }}>
            <span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>Tone</span>
            <h4 style={{ color: "var(--paper)" }}>Warm & educational</h4>
            <p style={{ color: "#e9dde3" }}>Encouraging and clear. Explains why, celebrates progress.</p>
            <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(254,255,248,.08)", color: "var(--paper)", fontFamily: "var(--ko)" }}>Nice! 포장 means “to go.” You’ll say it at every café counter.</p>
          </div>
          <div className="bg-card" style={{ background: "var(--yellow)" }}>
            <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Tone</span>
            <h4>Sarcastic but supportive</h4>
            <p style={{ color: "var(--plum)" }}>Like an auntie: teases you to keep going because she believes you can.</p>
            <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(67,11,39,.08)", color: "var(--plum)", fontFamily: "var(--ko)" }}>포장. Again? Honey, this is the fourth time. Say it like you mean it.</p>
          </div>
        </div>
      </Sec>

      <Sec id="tagline" title="Tagline" intro="The line that positions Memrise for committed learners, going past the basics. Set in FAIRE Octave, sentence case, with the full stop.">
        <Tile big bg="#f3f2ec" cap="Tagline">
          <div className="bg-quote" style={{ margin: "0 auto", textAlign: "center", fontSize: "clamp(48px, 8vw, 112px)", color: "#222121" }}>More than hello.</div>
        </Tile>
        <div className="bg-grid g2">
          <Tile big cap="Supporting line" inStyle={{ placeItems: "stretch" }}><Supporting /></Tile>
          <Tile big cap="Hello, in many languages: the multilingual texture" inStyle={{ placeItems: "stretch" }}><Hellos /></Tile>
        </div>
      </Sec>
    </Page>
  );
}
