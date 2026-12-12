"use client";
import { Page, Sec } from "../kit";

const ROWS = [
  ["Live prototype", "Web app · Next.js", "https://memrise-prototype.vercel.app/home"],
  ["Figma file", "Design · JennaChoi_CD5-VXD", "https://www.figma.com/design/kkZzS04pclCc4TopOMhVM7/JennaChoi_CD5-VXD"],
  ["Source code", "GitHub repository", "https://github.com/jennaCh0i/memrise-prototype"],
  ["FAIRE Octave", "Display typeface", null],
  ["DM Sans", "Google Fonts", "https://fonts.google.com/specimen/DM+Sans"],
  ["Noto Sans KR", "Google Fonts", "https://fonts.google.com/noto/specimen/Noto+Sans+KR"],
  ["Faustina", "Google Fonts · numbers", "https://fonts.google.com/specimen/Faustina"],
];
const BACK = [
  ["Tell the app your life", "starts from the learner’s reason, not a level, so every lesson is a conversation they’ll actually have."],
  ["Rehearse with a local", "teaches language the way people speak it, from the people who speak it."],
  ["Pocket cards", "put the right phrase in their hand the day they need it, so they arrive ready."],
  ["Speaking room", "keeps people in the loop: real voices, real feedback, not just an algorithm scoring you."],
];
const Folder = () => <svg width="20" height="16" viewBox="0 0 20 16"><path d="M0 2a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z" fill="#c9c9c9" /></svg>;

export default function WrapUp() {
  return (
    <Page title="Wrap-up" lede="Back to why: the conversations that come after hello.">
      <Sec id="mission" title="Back to the mission" intro="Memrise exists for the conversations that come after hello. Each scenario answers it." items={BACK.map(([t, d], i) => [`Scenario ${i + 1} · ${t}`, d.charAt(0).toUpperCase() + d.slice(1)])} />

      <Sec id="ai" title="AI acknowledgments" intro="AI tools used in this project, and what for.">
        <table className="bg-res">
          <thead><tr><th style={{ width: 260 }}>Tool</th><th>Used for</th></tr></thead>
          <tbody>
            <tr><td>Claude (Anthropic)</td><td>Writing and debugging the prototype code (Next.js) and the iOS shell (SwiftUI); building this guidelines site; drafting Korean lesson phrases and placeholder copy, later reviewed.</td></tr>
            <tr><td>Image generation / editing</td><td>—</td></tr>
            <tr><td>Other</td><td>—</td></tr>
          </tbody>
        </table>
      </Sec>

      <section id="resources" className="bg-sec">
        <div className="bg-sec-head"><h2 className="bg-h2">Resources</h2><div /></div>
        <div className="bg-scroll-x" style={{ marginTop: -20 }}>
          <table className="bg-res">
            <thead><tr><th>Name</th><th style={{ width: 260 }}>Kind</th><th style={{ width: 40 }} /></tr></thead>
            <tbody>
              {ROWS.map(([n, k, u]) => (
                <tr key={n}>
                  <td><span className="ic"><Folder /></span>{u ? <a href={u} target="_blank" rel="noreferrer">{n}</a> : n}</td>
                  <td>{k}</td>
                  <td style={{ textAlign: "right" }}>{u ? "↗" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ height: 76 }} />
      </section>

      <section id="thank-you" className="bg-sec">
        <div className="bg-tile" style={{ margin: "76px 0", background: "var(--yellow)", padding: "clamp(64px, 12vw, 160px) 32px", display: "grid", justifyItems: "center", gap: 24, textAlign: "center" }}>
          <div className="bg-quote" style={{ fontSize: "clamp(56px, 9vw, 128px)", color: "var(--plum)" }}>Thank you!</div>
          <div style={{ color: "var(--plum)", fontSize: 15 }}>More than hello.</div>
        </div>
      </section>
    </Page>
  );
}
