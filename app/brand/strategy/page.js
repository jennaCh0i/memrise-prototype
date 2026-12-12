"use client";
import { Page, Sec, Fig, Note } from "../kit";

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
const COMPETITORS = [["Duolingo", "owns play", "#58cc02"], ["Babbel", "owns structure", "#ff6f2c"], ["Rosetta Stone", "owns immersion", "#f2b705"], ["Memrise", "owns real human voices", "var(--plum)"]];
const GOALS = [
  ["Features", "Goal-based onboarding. Short daily sessions sized for real attention spans. Real-world milestones instead of XP. A defined outcome with an end point."],
  ["Mood & tone", "Real faces and voices as the visual signature. An editorial serif identity that signals grown-up, not gamified. Encouraging notifications instead of guilt."],
  ["Proof", "Human feedback in the loop. AI as a guide, never the teacher."],
];
const KEYWORDS = [
  ["Memorable", "Actual people, actual situations, actual conversations."],
  ["Human", "Voices and faces, not mascots and points."],
  ["Fearless", "Show up daily, so you’re prepared when it counts."],
  ["Committed", "Built for people with a reason, not a whim."],
  ["Warm", "Serious about your goal, never cold about you."],
];
const KW_COLORS = ["var(--yellow)", "var(--lilac)", "var(--periwinkle)", "var(--plum)", "var(--tomato)"];
const PEOPLE = [
  ["The young international student", "Korean · moving to Seoul", "A semester at Yonsei. Wants to order food alone, ride the subway and actually talk to a roommate — not just survive.", "/brand/screens/10-home.webp"],
  ["The relocating professional", "French · moving to Lyon", "Moving for work. Needs to handle a lease, a bank and client small talk in a language she studied once and froze in.", null],
  ["The long-term traveler", "Any language · months abroad", "Not a two-week tourist. Wants to be the person who can ask, joke and say thanks properly in every place they stay.", null],
];
const SCENARIOS = [
  ["Tell the app your life", "Onboarding asks one open question — what’s happening in your life? AI reads the answer, picks the situations that matter, and builds a plan that counts down to the date you’ll need them.", "/brand/screens/02-onboarding-where.webp"],
  ["Rehearse with a local", "Each situation is a set of short scenes. Watch a local say it, say it back, build the line, then handle the curveball (“드시고 가세요?”).", "/brand/screens/22-scene-listen.webp"],
  ["Take it with you", "Every line you rehearse becomes a pocket card — reviewed in quick sessions and pinned to your lock screen the day you need it.", "/brand/screens/31-review-prompt.webp"],
  ["Talk to real people", "A live speaking room with a prompt, a timer and a turn order. Learners speak (or type), get a gentle fix, and ask natives what textbooks skip.", "/brand/screens/40-live-room.webp"],
];
// How the structure answers the pain points (deck: explain why the IA is built this way).
const IA_WHY = [
  ["Home counts down to a real date", "Fixes no structure: the plan is built from the learner’s own reason and ends on the day they need it, so every day has a lesson and an end point. (Scenario 1)"],
  ["Lessons are situations, cut into short scenes", "Fixes slow pacing: one situation is five scenes you can finish in a few minutes, in the order you’ll meet them in real life. (Scenario 2)"],
  ["Flash cards are your own lines", "Fixes lost content: every line you rehearse becomes a card in your deck, so your work is never taken away. (Scenario 3)"],
  ["Community puts people back in the loop", "Fixes inconsistent AI: AI only sets up the plan; real learners and native speakers do the talking and the correcting. (Scenario 4)"],
];

export default function Strategy() {
  return (
    <Page title="Strategy" lede="From a passive study app to an active speaking habit. Memrise stops competing on games and starts claiming the serious learner: real people, real voices, the one lane nobody else can copy.">
      <Sec id="mission" title="Mission"
        intro="Memrise exists for the conversations that come after hello. We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood." />

      <Sec id="brand" title="Brand"
        intro={["Duolingo teaches you to play. Memrise teaches you to talk.", "Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Everyone else already owns a lane. Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real human voices, and the brand finally says so: grown-up, editorial and warm, never gamified."]}>
        <div className="bg-grid g4 keep2">
          {COMPETITORS.map(([n, l, c]) => (
            <div key={n} className="bg-card" style={n === "Memrise" ? { background: "var(--plum)" } : undefined}>
              <span style={{ display: "block", width: 14, height: 14, borderRadius: 4, background: n === "Memrise" ? "var(--yellow)" : c }} />
              <h4 style={n === "Memrise" ? { color: "var(--paper)" } : undefined}>{n}</h4>
              <p style={n === "Memrise" ? { color: "#e9dde3" } : undefined}>{l}</p>
            </div>
          ))}
        </div>
        <div className="bg-grid g3">{GOALS.map(([t, d]) => <div key={t} className="bg-card"><span className="bg-eyebrow">Strategic goal</span><h4>{t}</h4><p>{d}</p></div>)}</div>
      </Sec>

      <Sec id="current-state" title="Current state"
        intro="Memrise has something its competitors don’t, real people saying real things, but the brand and the app don’t make that strength clear. Here is what it offers today, and where it falls short.">
        <div className="bg-grid g4 keep2">{OFFER.map(([t, d]) => <div key={t} className="bg-card"><span className="bg-eyebrow">Today</span><h4>{t}</h4><p>{d}</p></div>)}</div>
        <div className="bg-grid g2">
          <div className="bg-card" style={{ background: "var(--plum)" }}><span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>Behavioral</span><h4 style={{ color: "var(--paper)" }}>No structure</h4><p style={{ color: "#e9dde3" }}>Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop.</p></div>
          <div className="bg-card" style={{ background: "var(--yellow)" }}><span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Positional</span><h4>No clear identity</h4><p style={{ color: "var(--plum)" }}>Memrise owns real human voices and has never said so, so it reads as a less fun Duolingo.</p></div>
        </div>
      </Sec>

      <Sec id="pain-points" title="Pain points" intro="From App Store reviews, Reddit threads and a walk through the current app." items={PAINS}>
        <div className="bg-tile pad" style={{ background: "var(--yellow)", padding: "48px 24px" }}>
          <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>The need, in one line</span>
          <div className="bg-quote" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", marginTop: 10, color: "var(--plum)" }}>Turn Memrise from a passive study app into an active language habit, built around real human voices, daily structure and visible progress.</div>
        </div>
        <Note>Stats and pain points are from your week 2 research page in Figma. Double-check the user numbers before presenting, because sources disagree.</Note>
      </Sec>

      <Sec id="key-words" title="Key words" intro="Five words we’re taking forward.">
        <div className="bg-grid g5">
          {KEYWORDS.map(([w, d], i) => (
            <div key={w} className="bg-card" style={{ background: KW_COLORS[i] }}>
              <span className="bg-num" style={{ color: i === 3 ? "#d9c6cf" : "var(--plum)" }}>{String(i + 1).padStart(2, "0")}</span>
              <h4 style={{ color: i === 3 ? "var(--paper)" : "var(--plum)", fontSize: 30 }}>{w}</h4>
              <p style={{ color: i === 3 ? "#e9dde3" : "var(--plum)" }}>{d}</p>
            </div>
          ))}
        </div>
        <Note>In week 4 the words became Memorable · Human · Fearless · Committed · Warm, but the descriptions under them were kept from week 3 (Real · Ready). Check “Memorable” and “Fearless” still read right.</Note>
      </Sec>

      <Sec id="who-its-for" title="Who it’s for" intro="Three people with a real reason and a real date. The prototype follows the first one: Korean, Seoul.">
        <div className="bg-grid g3">
          {PEOPLE.map(([t, s, d]) => (
            <div key={t} className="bg-card"><span className="bg-eyebrow">{s}</span><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
        <Note>Persona details are drafted from your notes. Swap in your own persona names, ages and quotes if you have them.</Note>
      </Sec>

      <Sec id="user-scenarios" title="User scenarios" intro="The four moments the rebrand is built around. Each one is playable in the prototype.">
        <div className="bg-grid g4 keep2">
          {SCENARIOS.map(([t, d, img], i) => (
            <div key={t} className="bg-card" style={{ display: "grid", gap: 14, alignContent: "start" }}>
              <span className="bg-num">{`Scenario ${i + 1}`}</span>
              <h4 style={{ margin: 0 }}>{t}</h4>
              <p>{d}</p>
              <div className="bg-phone" style={{ width: "62%", margin: "8px auto 0" }}><img src={img} alt={t} loading="lazy" /></div>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="ia" title="IA & user flow" intro="Four tabs, a first-run onboarding, and system surfaces outside the app. The structure follows the learner’s calendar: the situations they’ll face, in the order they’ll face them. Here is why it’s built this way." items={IA_WHY}>
        <div className="bg-grid">
          <Fig src="/brand/ia-map.webp" cap="IA map: onboarding, plan, pocket, explore, me, and outside the app" />
          <Fig src="/brand/user-flow.webp" cap="User flow: from first open to ready in real life" />
          <Fig src="/brand/lesson-flow.webp" cap="Lesson flow: one scene, Memrise today (A) vs. the rebrand (B), plus the language layer" />
        </div>
        <Note>The IA map still shows Plan · Pocket · Explore · Me. The app ships with Home · Lessons · Flash cards · Community (decided in week 8). Worth updating the map so they match.</Note>
      </Sec>
    </Page>
  );
}
