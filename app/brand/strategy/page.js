"use client";
import { Page, Sec, Fig, Note, Items } from "../kit";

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
    <Page title="Strategy" lede="From a passive study app to an active speaking habit. Memrise stops competing on games and starts claiming the serious learner.">
      <Sec id="rebrand" title="Rebrand strategy" intro="Everyone else already owns a lane. The one Memrise has always had — real people, real voices — is the one nobody else can copy.">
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
        <div className="bg-tile pad" style={{ marginTop: 16, background: "var(--yellow)" }}>
          <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Brand story</span>
          <div className="bg-quote" style={{ marginTop: 10 }}>Duolingo teaches you to play. Memrise teaches you to talk.</div>
          <p className="bg-p" style={{ marginTop: 14, color: "var(--plum)" }}>Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Memrise is for the conversations that come after hello.</p>
        </div>
      </Sec>

      <Sec id="mission" title="Mission">
        <div className="bg-tile pad" style={{ background: "var(--plum)", marginTop: 20 }}>
          <div className="bg-quote" style={{ color: "var(--paper)" }}>Memrise exists for the conversations that come after hello. We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood.</div>
        </div>
      </Sec>

      <Sec id="keywords" title="Key words" intro="Five words we’re taking forward.">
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

      <Sec id="tagline" title="Tagline" intro="The line that positions Memrise for committed learners — going past the basics. Set in FAIRE Octave, sentence case, with the full stop.">
        <div className="bg-tile" style={{ marginTop: 24, padding: "clamp(40px, 8vw, 110px) 24px", textAlign: "center", background: "#f3f2ec" }}>
          <div className="bg-quote" style={{ margin: "0 auto", fontSize: "clamp(48px, 8vw, 112px)", color: "#222121" }}>More than hello.</div>
        </div>
        <div className="bg-grid g2">
          <Fig src="/brand/supporting-line.webp" cap="Supporting line — “Seriously. You can go past ‘gracias’.”" />
          <Fig src="/brand/hellos.webp" cap="Hello, in many languages — the multilingual texture" />
        </div>
      </Sec>

      <Sec id="voice" title="Voice" intro="Same lessons, two voices. Learners pick one in onboarding and can switch any time in Profile › Tone.">
        <div className="bg-grid g2">
          <div className="bg-card" style={{ background: "var(--plum)" }}>
            <span className="bg-eyebrow" style={{ color: "#d9c6cf" }}>Tone</span>
            <h4 style={{ color: "var(--paper)" }}>Warm & educational</h4>
            <p style={{ color: "#e9dde3" }}>Encouraging and clear — explains why, celebrates progress.</p>
            <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(254,255,248,.08)", color: "var(--paper)", fontFamily: "var(--ko)" }}>Nice — 포장 means “to go.” You’ll say it at every café counter.</p>
          </div>
          <div className="bg-card" style={{ background: "var(--yellow)" }}>
            <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Tone</span>
            <h4>Sarcastic but supportive</h4>
            <p style={{ color: "var(--plum)" }}>Like an auntie — teases you to keep going because she believes you can.</p>
            <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(67,11,39,.08)", color: "var(--plum)", fontFamily: "var(--ko)" }}>포장. Again? Honey, this is the fourth time. Say it like you mean it.</p>
          </div>
        </div>
      </Sec>

      <Sec id="people" title="Who it’s for" intro="Three people with a real reason and a real date. The prototype follows the first one — Korean, Seoul.">
        <div className="bg-grid g3">
          {PEOPLE.map(([t, s, d]) => (
            <div key={t} className="bg-card"><span className="bg-eyebrow">{s}</span><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
        <Note>Persona details are drafted from your notes — swap in your own persona names, ages and quotes if you have them.</Note>
      </Sec>

      <Sec id="scenarios" title="User scenarios" intro="The four moments the rebrand is built around. Each one is playable in the prototype.">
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

      <Sec id="ia" title="IA & user flow" intro="Four tabs, a first-run onboarding, and system surfaces outside the app. The structure follows the learner’s calendar: the situations they’ll face, in the order they’ll face them.">
        <h3 className="bg-h3" style={{ marginTop: 40 }}>Why it’s built this way</h3>
        <Items items={IA_WHY} />
        <div className="bg-grid" style={{ marginTop: 48 }}>
          <Fig src="/brand/ia-map.webp" cap="IA map — onboarding, plan, pocket, explore, me, and outside the app" />
          <Fig src="/brand/user-flow.webp" cap="User flow — from first open to ready in real life" />
          <Fig src="/brand/lesson-flow.webp" cap="Lesson flow — one scene, Memrise today (A) vs. the rebrand (B), plus the language layer" />
        </div>
        <Note>The IA map still shows Plan · Pocket · Explore · Me. The app ships with Home · Lessons · Flash cards · Community (decided in week 8) — worth updating the map so they match.</Note>
      </Sec>
    </Page>
  );
}
