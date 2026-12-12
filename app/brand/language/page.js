"use client";
import { Page, Sec, Tile } from "../kit";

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
          <Tile cap="Supporting line: “Seriously. You can go past ‘gracias’.”"><img src="/brand/supporting-line.webp" alt="Supporting line" style={{ width: "100%", height: "auto" }} /></Tile>
          <Tile cap="Hello, in many languages: the multilingual texture"><img src="/brand/hellos.webp" alt="Hello in many languages" style={{ width: "100%", height: "auto" }} /></Tile>
        </div>
      </Sec>
    </Page>
  );
}
