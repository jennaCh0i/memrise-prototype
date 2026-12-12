"use client";
import { Page, Sec } from "./kit";

const STATS = [["70–87M", "registered users worldwide (company-reported figures vary by source)"], ["20+", "languages officially offered"], ["4.8", "out of 5 · 287,000+ ratings on the App Store"], ["~$13", "a month for Pro, about $60–83 a year: a reasonable price"], ["2.67", "out of 5 · user-flow rating on Mobbin"], ["2018", "last funding round: 8 years with no new capital, while competitors scaled"]];
const OFFER = [
  ["Video lessons", "Short clips of native speakers saying real words and phrases."],
  ["MemBot", "A chatbot you type or talk to in your target language; it corrects you and keeps the chat going."],
  ["Flashcard review", "Spaced-repetition quizzing, the original 2010 feature, still in the app."],
  ["AI Buddies", "Grammar, Culture and Translator Buddy: small AI tools added in 2025."],
];
const PAINS = [
  ["Lost content", "Removing community-made courses in 2024 cut off long-time users who had built their own decks for years."],
  ["Slow pacing", "Lessons feel slow, with no way to skip ahead."],
  ["Inconsistent AI", "MemBot and the Buddies read as repetitive and mismatched to the learner’s real level."],
  ["Unresponsive support", "Slow or missing replies, especially around cancelling and billing."],
  ["Unstable experience", "Bugs, broken video playback and lost streaks show up again and again in reviews."],
];
const INSIGHTS = [
  ["Built for serious learners", "A positioning line, not a feature: this isn’t a gamified app for dabbling. It’s for people who actually want to speak."],
  ["AI as a guide, not the teacher", "MemBot customizes your journey and helps along the way, but only as a guide."],
  ["Real conversations, real emotional context", "No more random vocabulary drills or robotic sentence repetition. Practice is built around actual situations with stakes and tone."],
  ["People need people", "Real human feedback in the loop: a native speaker or tutor checking in, not just an algorithm scoring you."],
];

export default function Introduction() {
  return (
    <Page title="Brand guidelines"
      lede="Memrise is the language app for people with a real reason to speak. This is the rebrand: who Memrise is today, why it needed to change, and how the new brand and app show up.">
      <Sec id="about" title="About Memrise"
        intro={["Memrise is a London-based language-learning app, originally launched in 2010 as a flashcard and spaced-repetition tool. It has since evolved into a video-based, AI-assisted platform built around native-speaker content and conversational practice.", "Current mission: help people learn a language well enough to actually use it in real life, not just pass a test. Real people, not robotic voices. Values: playfulness, curiosity, authenticity, and effectiveness grounded in memory science."]}>
        <div className="bg-grid g3">{STATS.map(([n, l]) => <div key={l} className="bg-stat"><b>{n}</b><span>{l}</span></div>)}</div>
        <div className="bg-grid g4 keep2">{OFFER.map(([t, d]) => <div key={t} className="bg-card"><span className="bg-eyebrow">Core offering today</span><h4>{t}</h4><p>{d}</p></div>)}</div>
      </Sec>

      <Sec id="current-state" title="Current state"
        intro="Memrise has something its competitors don’t, real people saying real things, but the brand and the app don’t make that strength clear.">
        <div className="bg-grid g2">
          <div className="bg-card" style={{ background: "var(--plum)" }}><span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>Behavioral</span><h4 style={{ color: "var(--paper)" }}>No structure</h4><p style={{ color: "#e9dde3" }}>Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop.</p></div>
          <div className="bg-card" style={{ background: "var(--yellow)" }}><span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Positional</span><h4>No clear identity</h4><p style={{ color: "var(--plum)" }}>Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real human voices and has never said so, so it reads as a less fun Duolingo.</p></div>
        </div>
        <div className="bg-grid g2">
          <div className="bg-card"><span className="bg-eyebrow">Research · attention span</span><h4>Shorter every generation</h4><p>Gen Z averages 7.2 seconds, Millennials 10.8, Boomers 18.4, the Silent Generation 23.7. Standard lessons elsewhere run 3–5 minutes; hard ones 5–10.</p></div>
          <div className="bg-card"><span className="bg-eyebrow">Research · competitors</span><h4>Guilt, not reasons</h4><p>Duolingo turns the owl angry, melting or sad to push you back into the app, and it gets more frustrated later in the day when your streak is in danger.</p></div>
        </div>
        <div className="bg-grid g2">
          <div className="bg-card"><span className="bg-eyebrow">Current learning flow</span><h4>Study first</h4><p>Pick a language and lessons (grammar, writing, speaking) → learn new words through native-speaker videos and audio → drill with multiple choice and fill-in-the-blank → spaced-repetition review.</p></div>
          <div className="bg-card" style={{ background: "var(--plum)" }}><span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>New learning flow</span><h4 style={{ color: "var(--paper)" }}>Speak first</h4><p style={{ color: "#e9dde3" }}>Pick a real situation and watch a native video → repeat it, recording yourself → get feedback → stay motivated to come back.</p></div>
        </div>
      </Sec>

      <Sec id="pain-points" title="Pain points" intro="From App Store reviews, Reddit threads and a walk through the current app." items={PAINS} />

      <Sec id="insights" title="Insights & needs"
        intro={["The committed adult learner, 25–40: relocating for work or love, needing client-facing fluency, or reconnecting with a heritage language to use with family.", "Emotionally, they feel behind. They have tried Duolingo, collected the streak, and still froze when it counted. They don’t want to be scored. They want to be understood. Their belief: “I’m bad at languages.” The truth is they were never given structure, or a reason to speak."]}
        items={INSIGHTS}>
        <div className="bg-tile pad" style={{ background: "var(--yellow)", padding: "48px 24px" }}>
          <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>The need, in one line</span>
          <div className="bg-quote" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", marginTop: 10, color: "var(--plum)" }}>Turn Memrise from a passive study app into an active language habit, built around real human voices, daily structure and visible progress.</div>
          <p className="bg-p" style={{ marginTop: 14, color: "var(--plum)" }}>Stick. Active. Return.</p>
        </div>
      </Sec>
    </Page>
  );
}
