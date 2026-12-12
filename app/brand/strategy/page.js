"use client";
import { Page, Sec, Fig, Mark } from "../kit";
import { BrandIcon } from "../board";

const COMPETITORS = [["Duolingo", "owns play", "#58cc02"], ["Babbel", "owns structure", "#ff6f2c"], ["Rosetta Stone", "owns immersion", "#f2b705"], ["Memrise", "owns real situations", "var(--plum)"]];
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
const PEOPLE = [
  ["The young international student", "Korean · moving to Seoul", "A semester at Yonsei. Wants to order food alone, ride the subway and actually talk to a roommate — not just survive.", "student", "book", "70% 40%"],
  ["The relocating professional", "French · moving to Lyon", "Moving for work. Needs to handle a lease, a bank and client small talk in a language she studied once and froze in.", "professional", "chat", "50% 35%"],
  ["The long-term traveler", "Any language · months abroad", "Not a two-week tourist. Wants to be the person who can ask, joke and say thanks properly in every place they stay.", "traveler", "camera", "50% 30%"],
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
    <Page title="Strategy" lede="Every language app competes on games. Nobody has built for the serious learner, the person with a real reason and a real date, through real scenarios. That is the lane Memrise takes: from a passive study app to an active speaking habit.">
      <Sec id="rebrand" title="Rebrand strategy"
        intro={["No structure. No position. Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real situations and has never said so, so it reads as a less fun Duolingo. Nothing out there is built for the serious learner with a real place and a real date to be ready for.", "So the rebrand stops pushing streaks, XP and guilt, and claims the serious learner: real faces and voices, real scenarios, and a plan with an end point. From a passive study app to an active speaking habit."]}>
        <div className="bg-grid g4 keep2">
          {COMPETITORS.map(([n, l, c]) => (
            <div key={n} className="bg-card">
              {n === "Memrise" ? <span style={{ display: "block", width: 40, height: 40 }}><Mark size={40} bottom="#4F002B" /></span> : <img src={`/brand/comp/${{ Duolingo: "duolingo", Babbel: "babbel", "Rosetta Stone": "rosetta" }[n]}.webp`} alt={n} style={{ display: "block", width: 40, height: 40, borderRadius: 4 }} />}
              <h4>{n}</h4>
              <p>{l}</p>
            </div>
          ))}
        </div>
        <div className="bg-grid g3">{GOALS.map(([t, d]) => <div key={t} className="bg-card"><span className="bg-eyebrow">Strategic goal · claim the serious learner</span><h4>{t}</h4><p>{d}</p></div>)}</div>
      </Sec>

      <Sec id="brand-story" title="Brand story">
        <div className="bg-tile pad" style={{ padding: "48px 24px" }}>
          <div className="bg-quote">Duolingo teaches you to play. Memrise teaches you to talk.</div>
          <p className="bg-p" style={{ marginTop: 14 }}>Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Memrise is for the conversations that come after hello.</p>
        </div>
      </Sec>

      <Sec id="mission" title="Mission statement">
        <div className="bg-tile pad" style={{ padding: "48px 24px" }}>
          <div className="bg-quote">Memrise exists for the conversations that come after hello. We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood.</div>
        </div>
      </Sec>

      <Sec id="key-words" title="Key words" intro="Five key attributes the new brand is built on.">
        <div className="bg-grid g5">
          {KEYWORDS.map(([w, d], i) => (
            <div key={w} className="bg-card">
              <span className="bg-num">{String(i + 1).padStart(2, "0")}</span>
              <h4 style={{ fontSize: 30 }}>{w}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="tagline" title="Tagline" intro={["The line that positions Memrise for committed learners, going past the basics. Set in FAIRE Octave, sentence case, with the full stop.", "Explored along the way: Make it yours · Speak easy · Here for the long talk · Say it like you mean it · Real voices. Real moments. · Get the joke · Make language stick · Show up. Speak up. · Beyond the basics · Memorize it. Memrise it. Master it."]}>
        <div className="bg-tile" style={{ padding: "clamp(40px, 8vw, 110px) 24px", textAlign: "center", background: "#f3f2ec" }}>
          <div className="bg-quote" style={{ margin: "0 auto", fontSize: "clamp(48px, 8vw, 112px)", color: "#222121" }}>More than hello.</div>
        </div>
      </Sec>

      <Sec id="who-its-for" title="Who it’s for" intro="Three people with a real reason and a real date. The prototype follows the first one: Korean, Seoul.">
        <div className="bd-persona">
          {PEOPLE.map(([t, s, d, img, icon, pos], i) => (
            <figure key={t} className="bd-persona-card">
              <img src={`/brand/persona/${img}.webp`} alt={t} loading="lazy" style={{ objectPosition: pos }} />
              <figcaption>
                <div className="bd-persona-top"><h4>{t}</h4><BrandIcon name={icon} size={26} /></div>
                <div className="bd-persona-bot">
                  <div><span className="bd-persona-n">[ {String(i + 1).padStart(2, "0")} ]</span><span className="bd-persona-s">{s}</span></div>
                  <p>{d}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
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
        <div className="bg-grid bg-rows">
          <Fig src="/brand/ia-map.webp" cap="IA map: onboarding, plan, pocket, explore, me, and outside the app" />
          <Fig src="/brand/user-flow.webp" cap="User flow: from first open to ready in real life" />
          <Fig src="/brand/lesson-flow.webp" cap="Lesson flow: one scene, Memrise today (A) vs. the rebrand (B), plus the language layer" />
        </div>
      </Sec>
    </Page>
  );
}
