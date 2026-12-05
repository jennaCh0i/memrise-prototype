"use client";
import { Page, Sec, Note, Lockup } from "../kit";

const LINKS = [
  ["Live prototype", "memrise-prototype.vercel.app", "https://memrise-prototype.vercel.app/home"],
  ["Figma file", "JennaChoi_CD5-VXD", "https://www.figma.com/design/kkZzS04pclCc4TopOMhVM7/JennaChoi_CD5-VXD"],
  ["Source code", "github.com/jennaCh0i/memrise-prototype", "https://github.com/jennaCh0i/memrise-prototype"],
];
const BACK = [
  ["Tell the app your life", "starts from the learner’s reason, not a level — so every lesson is a conversation they’ll actually have."],
  ["Rehearse with a local", "teaches language the way people speak it, from the people who speak it."],
  ["Pocket cards", "put the right phrase in their hand the day they need it — so they arrive ready."],
  ["Speaking room", "keeps people in the loop: real voices, real feedback, not just an algorithm scoring you."],
];

export default function WrapUp() {
  return (
    <Page title="Wrap-up" lede="Back to why: the conversations that come after hello.">
      <Sec id="mission" title="Back to the mission">
        <div className="bg-tile pad" style={{ background: "var(--plum)", marginTop: 20 }}>
          <div className="bg-quote" style={{ color: "var(--paper)" }}>Memrise exists for the conversations that come after hello.</div>
        </div>
        <div className="bg-grid g2">
          {BACK.map(([t, d], i) => <div key={t} className="bg-card"><span className="bg-num">{`Scenario ${i + 1}`}</span><h4>{t}</h4><p>{d}</p></div>)}
        </div>
      </Sec>

      <Sec id="ai" title="AI acknowledgments" intro="AI tools used in this project, and what for.">
        <table className="bg-table">
          <thead><tr><th style={{ width: 220 }}>Tool</th><th>Used for</th></tr></thead>
          <tbody>
            <tr><td>Claude (Anthropic)</td><td>Writing and debugging the prototype code (Next.js) and the iOS shell (SwiftUI); building this guidelines site; drafting Korean lesson phrases and placeholder copy, later reviewed.</td></tr>
            <tr><td>Image generation / editing</td><td>—</td></tr>
            <tr><td>Other</td><td>—</td></tr>
          </tbody>
        </table>
        <Note>Fill in every other AI tool you used (for research, images or mockups) — your template’s example lists ChatGPT. I only know about the work I did.</Note>
      </Sec>

      <Sec id="resources" title="Resources">
        <div className="bg-grid g3">
          {LINKS.map(([t, s, u]) => (
            <a key={t} href={u} target="_blank" rel="noreferrer" className="bg-card" style={{ display: "block" }}>
              <span className="bg-eyebrow">{t}</span><h4 style={{ fontSize: 20 }}>{s} ↗</h4>
            </a>
          ))}
        </div>
        <div className="bg-tile" style={{ marginTop: 56, background: "var(--yellow)", padding: "clamp(40px, 8vw, 96px) 32px", display: "grid", justifyItems: "center", gap: 24, textAlign: "center" }}>
          <Lockup size={64} />
          <div className="bg-quote" style={{ fontSize: "clamp(48px, 8vw, 104px)" }}>Thank you!</div>
          <div style={{ color: "var(--plum)", fontSize: 15 }}>More than hello.</div>
        </div>
      </Sec>
    </Page>
  );
}
