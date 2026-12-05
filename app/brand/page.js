"use client";
import { Page, Sec, Fig, Lockup, Note } from "./kit";

const STATS = [["70–87M", "registered learners (figures vary by source)"], ["20+", "languages offered"], ["4.8", "App Store rating · 287,000+ ratings"], ["2.67", "out of 5 · user-flow rating (Mobbin)"], ["2018", "last funding round, while competitors scaled"]];
const OFFER = [
  ["Video lessons", "Short clips of native speakers saying real words and phrases."],
  ["MemBot", "A chatbot you type or talk to in your target language; it corrects you and keeps the chat going."],
  ["Flashcard review", "Spaced-repetition quizzing — the original 2010 feature, still in the app."],
  ["AI Buddies", "Grammar, Culture and Translator Buddy — small AI tools added in 2025."],
];
const PAINS = [
  ["Lost content", "Removing community-made courses in 2024 cut off long-time users who had built their own decks for years."],
  ["Slow pacing", "Lessons feel slow, with no way to skip ahead."],
  ["Inconsistent AI", "MemBot and the Buddies read as repetitive and mismatched to the learner’s real level."],
  ["Unresponsive support", "Slow or missing replies, especially around cancelling and billing."],
  ["Unstable experience", "Bugs, broken video playback and lost streaks show up again and again in reviews."],
];
const INSIGHTS = [
  ["Built for serious learners", "A positioning line, not a feature: this isn’t a gamified app for dabbling — it’s for people who actually want to speak."],
  ["AI as a guide, not the teacher", "AI sets up and tailors the plan. People do the teaching."],
  ["Real conversations, real context", "No random drills. Practice is built around real situations with stakes and tone."],
  ["People need people", "Real human feedback in the loop — a native speaker checking in, not just an algorithm scoring you."],
];

export default function Introduction() {
  return (
    <Page title="Brand guidelines" crumb="Introduction"
      lede="Memrise, rebranded for the committed learner. How the brand looks, sounds and behaves — from the logo to the app you can try at the end.">
      <section id="overview" className="bg-sec">
        <div className="bg-tile" style={{ background: "var(--plum)", padding: "clamp(28px, 6vw, 72px)", display: "grid", gap: 28 }}>
          <Lockup size={72} dark />
          <div className="bg-quote" style={{ color: "var(--paper)", fontSize: "clamp(44px, 7vw, 104px)" }}>More than hello.</div>
          <div style={{ color: "#d9c6cf", fontSize: 15, lineHeight: 1.6 }}>Jenna Choi · Communication Design 5: Visual IxD · Fall 2026</div>
        </div>
        <div className="bg-grid g3" style={{ marginTop: 16 }}>
          <Fig src="/brand/poster-01.webp" cap="Poster · the wordmark, unscripted" />
          <Fig src="/brand/poster-03.webp" cap="Poster · Get the joke!" />
          <Fig src="/brand/screens/10-home.webp" cap="App · Home, counting down to Seoul" bg="#f3f4ef" ratio="801 / 1200" pos="top" />
        </div>
      </section>

      <Sec id="about" title="About Memrise"
        intro="Memrise is a London-based language app, launched in 2010 as a flashcard and spaced-repetition tool. It has grown into a video-based, AI-assisted platform built around native-speaker content. Its stated mission: help people learn a language well enough to use it in real life — not just pass a test.">
        <div className="bg-grid g5 keep2">{STATS.map(([n, l]) => <div key={l} className="bg-stat"><b>{n}</b><span>{l}</span></div>)}</div>
        <h3 className="bg-h3">What it offers today</h3>
        <div className="bg-grid g4">{OFFER.map(([t, d]) => <div key={t} className="bg-card"><h4>{t}</h4><p>{d}</p></div>)}</div>
      </Sec>

      <Sec id="current-state" title="Current state"
        intro="Memrise has something its competitors don’t — real people saying real things — but the brand and the app don’t make that strength clear.">
        <div className="bg-grid g2">
          <div className="bg-card" style={{ background: "var(--plum)" }}><span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>Behavioral</span><h4 style={{ color: "var(--paper)" }}>No structure</h4><p style={{ color: "#e9dde3" }}>Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop.</p></div>
          <div className="bg-card" style={{ background: "var(--yellow)" }}><span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Positional</span><h4>No clear identity</h4><p style={{ color: "var(--plum)" }}>Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real human voices — and has never said so, so it reads as a less fun Duolingo.</p></div>
        </div>
      </Sec>

      <Sec id="pain-points" title="Pain points" intro="From App Store reviews, Reddit threads and a walk through the current app.">
        <div className="bg-grid g3">{PAINS.map(([t, d], i) => <div key={t} className="bg-card"><span className="bg-num">{String(i + 1).padStart(2, "0")}</span><h4>{t}</h4><p>{d}</p></div>)}</div>
      </Sec>

      <Sec id="insights" title="Insights & needs" intro="The committed adult learner, 25–40: relocating for work or love, needing client-facing fluency, or reconnecting with a heritage language. Many already tried Duolingo, kept the streak, and still froze when it counted. They don’t want to be scored — they want to be understood.">
        <div className="bg-grid g2">{INSIGHTS.map(([t, d], i) => <div key={t} className="bg-card"><span className="bg-num">{String(i + 1).padStart(2, "0")}</span><h4>{t}</h4><p>{d}</p></div>)}</div>
        <div className="bg-tile pad" style={{ marginTop: 16, background: "#fff4c2" }}>
          <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>The need, in one line</span>
          <div className="bg-quote" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", marginTop: 10 }}>Turn Memrise from a passive study app into an active language habit — built around real human voices, daily structure and visible progress.</div>
        </div>
        <Note>Stats and pain points are from your week 2 research page in Figma. Double-check the user numbers before presenting — sources disagree.</Note>
      </Sec>
    </Page>
  );
}
