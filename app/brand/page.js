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

// "Memrise · Current branding" slide (CD5 deck, Week 2): images kept where they sit on the slide (left, top, width, height in %)
const OLD = [
  ["logo", 0.0, 0.265, 24.65, 48.942, "The current logo: a hand-lettered MEMRISE with flags"],
  ["social", 27.182, 0.0, 25.45, 50.529, "Current social and mobile web pages"],
  ["web", 54.164, 0.265, 45.836, 51.19, "The current website"],
  ["desktop", 0.0, 51.455, 45.37, 48.545, "The current web app"],
  ["app-a", 46.769, 55.688, 30.247, 40.741, "Current lesson screens"],
  ["app-b", 78.414, 55.291, 19.72, 41.138, "Current video lesson screens"],
];
const COMP = [
  ["busuu", <>Built around <b>native-speaker community</b> feedback on user-submitted exercises.</>],
  ["duolingo", <><b>Gamified</b>, mascot-driven language app. The “Duo” owl is one of the most recognizable characters in tech branding.</>],
  ["rosetta", <>Rosetta Stone differentiates through <b>translation-free</b> “Dynamic Immersion” learning.</>],
  ["babbel", <>Conversation-first curriculum, positioned as the “serious,” structured, <b>grammar-forward</b> option.</>],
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

      <Sec id="current-branding" title="Current branding" intro="Where Memrise is today: a hand-lettered yellow wordmark with flags, mint-green lesson screens and a navy web app. Friendly, but it could be any language app.">
        <div className="bd-collage" style={{ aspectRatio: "1501 / 756" }}>
          {OLD.map(([f, l, t, w, h, a]) => <img key={f} src={`/brand/old/${f}.webp`} alt={a} loading="lazy" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />)}
        </div>
      </Sec>

      <Sec id="competitors" title="Competitors" intro="Four apps own the shelf, and each owns one idea. None of them is built around real people saying real things.">
        <div className="bd-comp">
          {COMP.map(([f, t]) => <div key={f}><img src={`/brand/comp/${f}.webp`} alt={f} loading="lazy" /><p>{t}</p></div>)}
        </div>
      </Sec>

      <Sec id="current-state" title="Current state"
        intro="Memrise has something its competitors don’t, real people saying real things, but the brand and the app don’t make that strength clear.">
        <div className="bg-grid g2">
          <div className="bg-card"><span className="bg-eyebrow">Behavioral</span><h4>No structure</h4><p>Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop.</p></div>
          <div className="bg-card"><span className="bg-eyebrow">Positional</span><h4>No clear identity</h4><p>Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real situations and has never said so, so it reads as a less fun Duolingo.</p></div>
        </div>
        <div className="bg-grid g2">
          <div className="bg-card"><span className="bg-eyebrow">Research · attention span</span><h4>Shorter every generation</h4><p>Gen Z averages 7.2 seconds, Millennials 10.8, Boomers 18.4, the Silent Generation 23.7. Standard lessons elsewhere run 3–5 minutes; hard ones 5–10.</p></div>
          <div className="bg-card"><span className="bg-eyebrow">Research · competitors</span><h4>Guilt, not reasons</h4><p>Duolingo turns the owl angry, melting or sad to push you back into the app, and it gets more frustrated later in the day when your streak is in danger.</p></div>
        </div>
        <div className="bg-grid g2">
          <div className="bg-card"><span className="bg-eyebrow">Current learning flow</span><h4>Study first</h4><p>Pick a language and lessons (grammar, writing, speaking) → learn new words through native-speaker videos and audio → drill with multiple choice and fill-in-the-blank → spaced-repetition review.</p></div>
          <div className="bg-card"><span className="bg-eyebrow">New learning flow</span><h4>Speak first</h4><p>Pick a real situation and watch a native video → repeat it, recording yourself → get feedback → stay motivated to come back.</p></div>
        </div>
      </Sec>

      <Sec id="pain-points" title="Pain points" intro="From App Store reviews, Reddit threads and a walk through the current app." items={PAINS} />

      <Sec id="insights" title="Insights & needs"
        intro={["The committed adult learner, 25–40: relocating for work or love, needing client-facing fluency, or reconnecting with a heritage language to use with family.", "Emotionally, they feel behind. They have tried Duolingo, collected the streak, and still froze when it counted. They don’t want to be scored. They want to be understood. Their belief: “I’m bad at languages.” The truth is they were never given structure, or a reason to speak."]}
        items={INSIGHTS}>
        <div className="bg-tile pad" style={{ padding: "48px 24px" }}>
          <span className="bg-eyebrow">The need, in one line</span>
          <div className="bg-quote" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", marginTop: 10 }}>Turn Memrise from a passive study app into an active language habit, built around real human voices, daily structure and visible progress.</div>
          <p className="bg-p" style={{ marginTop: 14 }}>Stick. Active. Return.</p>
        </div>
      </Sec>
    </Page>
  );
}
