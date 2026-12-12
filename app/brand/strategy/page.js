"use client";
import { Page, Sec } from "../kit";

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

export default function Strategy() {
  return (
    <Page title="Strategy" lede="Memrise is built from one idea outward: the conversations that come after hello. Real voices, real situations and a plan with an end date all exist to get people there.">
      <Sec id="mission" title="Mission"
        intro="Memrise exists for the conversations that come after hello. We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood." />

      <Sec id="brand" title="Brand"
        intro={["Duolingo teaches you to play. Memrise teaches you to talk.", "Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Memrise is the brand of real human voices. It looks editorial and grown-up, sounds warm and direct, and never feels like a game. The test: does this feel like a real conversation, or like a quiz?"]} />

      <Sec id="key-words" title="Key words" intro="Five words that describe how Memrise should feel, wherever it shows up.">
        <div className="bg-grid g5">
          {KEYWORDS.map(([w, d], i) => (
            <div key={w} className="bg-card" style={{ background: KW_COLORS[i] }}>
              <span className="bg-num" style={{ color: i === 3 ? "#d9c6cf" : "var(--plum)" }}>{String(i + 1).padStart(2, "0")}</span>
              <h4 style={{ color: i === 3 ? "var(--paper)" : "var(--plum)", fontSize: 30 }}>{w}</h4>
              <p style={{ color: i === 3 ? "#e9dde3" : "var(--plum)" }}>{d}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="audience" title="Audience" intro="Committed adult learners with a real reason and a real date: people moving, working or living in another language.">
        <div className="bg-grid g3">
          {PEOPLE.map(([t, s, d]) => (
            <div key={t} className="bg-card"><span className="bg-eyebrow">{s}</span><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
