"use client";
import { Page, Sec, Note } from "../kit";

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

export default function Resources() {
  return (
    <Page title="Resources">
      <section id="downloads" className="bg-sec" style={{ borderTop: 0 }}>
        <div className="bg-res-head"><h2 className="bg-h2">Resources</h2></div>
        <div className="bg-scroll-x">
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

      <Sec id="mission" title="Back to the mission" intro="Memrise exists for the conversations that come after hello. Each scenario in the prototype answers it." items={BACK.map(([t, d], i) => [`Scenario ${i + 1} · ${t}`, d.charAt(0).toUpperCase() + d.slice(1)])}>
        <div className="bg-tile" style={{ background: "var(--yellow)", padding: "clamp(40px, 8vw, 96px) 32px", display: "grid", justifyItems: "center", gap: 24, textAlign: "center" }}>
          <div className="bg-quote" style={{ fontSize: "clamp(48px, 8vw, 104px)" }}>Thank you!</div>
          <div style={{ color: "var(--plum)", fontSize: 15 }}>More than hello.</div>
        </div>
      </Sec>

      <Sec id="ai" title="AI acknowledgments" intro="AI tools used in this project, and what for.">
        <table className="bg-res">
          <thead><tr><th style={{ width: 260 }}>Tool</th><th>Used for</th></tr></thead>
          <tbody>
            <tr><td>Claude (Anthropic)</td><td>Writing and debugging the prototype code (Next.js) and the iOS shell (SwiftUI); building this guidelines site; drafting Korean lesson phrases and placeholder copy, later reviewed.</td></tr>
            <tr><td>Image generation / editing</td><td>—</td></tr>
            <tr><td>Other</td><td>—</td></tr>
          </tbody>
        </table>
        <Note>Fill in every other AI tool you used (for research, images or mockups). Your template’s example lists ChatGPT. I only know about the work I did.</Note>
      </Sec>
    </Page>
  );
}
