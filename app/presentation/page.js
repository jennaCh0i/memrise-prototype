"use client";
// Memrise — the brand guidelines site (/brand) as a presentation.
// Same look as /brand (it reuses brand.css and the kit's logo), one idea per 16:9 slide,
// in the order of the CD5 Figma Slides template: Brand overview → Proposal → Brand identity →
// Applications → Prototype → Wrap-up.
// Keys: → ← / space / PageUp PageDown, Home/End, G (or Esc) for the slide overview, F for full screen.
import { useCallback, useEffect, useRef, useState } from "react";
import { Mark, Lockup } from "../brand/kit";
import Icon from "@/components/Icons";

const W = 1152, H = 648;
const BYLINE = "Jenna Choi · CD5 Visual IxD · Fall 2026";
const TAIL = "M0 0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420V200H0Z";

const SECTIONS = {
  intro: { name: "Introduction", cover: { bg: "#430B27", fg: "#FEFFF8" } },
  overview: { name: "Brand overview", cover: { bg: "#430B27", fg: "#FEFFF8", pattern: true } },
  proposal: { name: "Proposal", cover: { bg: "#FFCF00", fg: "#430B27" } },
  identity: { name: "Brand identity", cover: { bg: "#F3F4EF", fg: "#430B27", mark: true } },
  apps: { name: "Applications", cover: { bg: "#222121", fg: "#FEFFF8", img: "/brand/poster-wall.webp" } },
  proto: { name: "Prototype", cover: { bg: "#430B27", fg: "#FFCF00" } },
  wrap: { name: "Wrap-up", cover: { bg: "#FFCF00", fg: "#430B27" } },
};
const LIGHT = ["#FFCF00", "#F3F4EF", "#E1B3E3", "#B1C2FA"];

// ---------------- the brand site's pieces, sized for a slide ----------------
function CoverArt({ c }) {
  if (c.pattern) return (
    <div className="bg-cover-art" style={{ opacity: .22 }}>
      <Mark size={620} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "-6%", top: "-22%" }} />
      <Mark size={440} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "38%", bottom: "-38%" }} />
    </div>
  );
  if (c.mark) return <div className="bg-cover-art"><Mark size={300} style={{ position: "absolute", right: "7%", top: "50%", transform: "translateY(-50%)" }} /></div>;
  if (c.bubbles) return <div className="bg-cover-art"><svg viewBox="0 0 420 200" style={{ position: "absolute", right: 0, bottom: 0, width: "62%" }}><path d={TAIL} fill="#FFCF00" /></svg></div>;
  if (c.img) return <div className="bg-cover-art"><img className="bg-cover-img" src={c.img} alt="" /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 30%, rgba(0,0,0,.45))" }} /></div>;
  return null;
}
function Cover({ sec, title, c, top }) {
  const cfg = c || SECTIONS[sec].cover;
  const light = LIGHT.includes(cfg.bg);
  return (
    <div className="pr cover">
      <header className="bg-cover full" style={{ background: cfg.bg, color: cfg.fg }}>
        <CoverArt c={cfg} />
        <div className="bg-cover-top">
          <Lockup size={30} dark={!light} ink={light ? "#4F002B" : undefined} />
          <span style={{ opacity: .8 }}>{top || SECTIONS[sec].name}</span>
        </div>
        <h1 className="bg-h1">{title}</h1>
      </header>
    </div>
  );
}
// a section of the site: serif label left, grey copy right, visuals full width below
function Sec({ sec, title, intro, children, n }) {
  return (
    <div className="pr">
      <div className="pr-top"><span>{SECTIONS[sec].name}</span><span className="pr-n">{String(n).padStart(2, "0")}</span></div>
      {title && <div className="bg-sec-head pr-head"><h2 className="bg-h2">{title}</h2><div>{intro && <p className="bg-p">{intro}</p>}</div></div>}
      <div className="pr-body">{children}</div>
    </div>
  );
}
const Card = ({ eyebrow, title, text, bg, dark, style, children }) => (
  <div className="bg-card" style={{ background: bg, ...style }}>
    {eyebrow && <span className="bg-eyebrow" style={dark ? { color: "#d9c6cf" } : bg ? { color: "var(--plum)" } : undefined}>{eyebrow}</span>}
    {title && <h4 style={dark ? { color: "var(--paper)" } : undefined}>{title}</h4>}
    {text && <p style={dark ? { color: "#e9dde3" } : bg ? { color: "var(--plum)" } : undefined}>{text}</p>}
    {children}
  </div>
);
const Fig = ({ src, cap, h, contain, bg, pos, style }) => (
  <figure className={`pr-fig${contain ? " contain" : ""}`} style={{ height: h, flex: h ? "none" : 1, ...style }}>
    <div className="bg-tile" style={{ background: bg }}><img src={src} alt={cap || ""} style={{ objectPosition: pos }} /></div>
    {cap && <figcaption className="bg-cap">{cap}</figcaption>}
  </figure>
);
const Phone = ({ src, h, live, cap }) => (
  <figure className="bg-fig" style={{ display: "grid", justifyItems: "center" }}>
    <div className="bg-phone" style={{ height: h, width: (h - 10) * 420 / 912 + 10 }}>{live ? <iframe src={src} title={cap || "Memrise prototype"} /> : <img src={src} alt={cap || "App screen"} />}</div>
    {cap && <figcaption className="bg-cap" style={{ textAlign: "center" }}>{cap}</figcaption>}
  </figure>
);
const Items = ({ items, cols = 2 }) => (
  <div className="bg-items" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: "none", columnGap: 40 }}>
    {items.map(([t, d], i) => <div key={t} className="bg-item"><span className="bg-num">{String(i + 1).padStart(2, "0")}</span><div><b>{t}</b><p>{d}</p></div></div>)}
  </div>
);
function AppIcon({ size, dark }) {
  return <div style={{ width: size, height: size, borderRadius: size * 0.225, background: dark ? "#2a2a28" : "#F3F4EF", display: "grid", placeItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,.18)" }}><Mark size={size * 0.62} bottom={dark ? "#EC4E32" : "#4F002B"} /></div>;
}
const lum = (h) => { const n = parseInt(h.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const center = { display: "grid", placeItems: "center" };

// ---------------- content (from /brand) ----------------
const SCENARIOS = [
  { n: 1, title: "Tell the app your life", start: "/onboarding?step=0",
    text: "Hana is moving to Seoul for a semester. Instead of picking a level from a dropdown, she writes what’s happening in her life. Memrise reads it, picks the situations that matter, and builds a plan that counts down to her flight.",
    why: "Starts from the learner’s reason, not a level — so every lesson is a conversation they’ll actually have.",
    shots: [["01-onboarding-welcome", "Welcome"], ["02-onboarding-where", "Where it takes you"], ["03-onboarding-trip", "Your trip"], ["04-onboarding-plan", "Your plan"], ["10-home", "Home · 42 days"]] },
  { n: 2, title: "Rehearse with a local", start: "/lesson/coffee-order/make-it-yours",
    text: "Day 13: coffee order. She makes the scene hers, watches the barista, says the line back, builds it word by word, hears 보·포·뽀 slowly, and handles the curveball — “드시고 가세요?”",
    why: "Teaches language the way people speak it, from the people who speak it.",
    shots: [["20-make-it-yours", "Make it yours"], ["21-lesson-detail", "5 scenes"], ["22-scene-listen", "Listen"], ["23-scene-speak", "Speak"], ["24-scene-build", "Build the line"], ["25-scene-slowly", "Hear it slowly"], ["26-scene-curveball", "Curveball"], ["27-scene-done", "Scene done"]] },
  { n: 3, title: "Pocket cards", start: "/flashcards",
    text: "Every line she rehearsed becomes a card. Twelve are due today: see the English, say the Korean, reveal, and write the hard ones by hand. The phrase she needs tomorrow goes on her lock screen.",
    why: "Puts the right phrase in their hand the day they need it — so they arrive ready.",
    shots: [["12-flashcards", "Decks"], ["30-deck", "Coffee order deck"], ["31-review-prompt", "In Korean?"], ["32-review-reveal", "Reveal"], ["33-review-write", "Write it"], ["34-review-done", "12 cards, done."]] },
  { n: 4, title: "Speaking room", start: "/community/live",
    text: "People need people. A live room with a prompt, a timer and a turn order: she speaks (or types), sees her words as a transcript with a gentle fix, and plays quick word games with other learners.",
    why: "Keeps people in the loop: real voices, real feedback, not just an algorithm scoring you.",
    shots: [["13-community", "Community"], ["40-live-room", "Live room"], ["41-question", "Ask a native"], ["14-play", "Play"], ["42-relay", "Word relay"]] },
];
const POSTERS = [["01", "memrise, unscripted"], ["02", "Learn the words that locals live by."], ["03", "Get the joke!"], ["04", "Memorize it. Memrise it. Master it."], ["05", "For conversations that change direction"], ["06", "For everyday life"], ["07", "Real phrases for real moments."], ["08", "Hello · everything in between · Goodbye"], ["13", "Learn → Live it"], ["14", "Practice everyday language."]];
const COMPETITORS = [["Duolingo", "owns play", "#58cc02"], ["Babbel", "owns structure", "#ff6f2c"], ["Rosetta Stone", "owns immersion", "#f2b705"], ["Memrise", "owns real human voices", "var(--plum)"]];
const KW = [["Memorable", "Actual people, actual situations, actual conversations."], ["Human", "Voices and faces, not mascots and points."], ["Fearless", "Show up daily, so you’re prepared when it counts."], ["Committed", "Built for people with a reason, not a whim."], ["Warm", "Serious about your goal, never cold about you."]];
const KW_COLORS = ["var(--yellow)", "var(--lilac)", "var(--periwinkle)", "var(--plum)", "var(--tomato)"];

// [section, label, slide(p)] — p = { n }
const SLIDES = [
  ["intro", "More than hello.", () => <Cover sec="intro" c={{ bg: "#430B27", fg: "#FEFFF8", pattern: true }} top={BYLINE} title={"More than\nhello."} />],
  ["intro", "Overview", (p) => (
    <Sec sec="intro" n={p.n}>
      <div className="bg-over-label" style={{ marginTop: 10 }}>Overview</div>
      <p className="bg-lede" style={{ fontSize: 30 }}>Memrise is the language app for people with a real reason to speak. This is who we are, what we stand for, and how the brand shows up — from the logo to the app you can try at the end.</p>
      <div className="bg-grid g3" style={{ flex: 1, marginTop: 28, minHeight: 0 }}>
        <Fig src="/brand/poster-01.webp" cap="Poster · the wordmark, unscripted" />
        <Fig src="/brand/poster-03.webp" cap="Poster · Get the joke!" />
        <Fig src="/brand/screens/10-home.webp" cap="App · Home, counting down to Seoul" bg="#f3f4ef" pos="top" />
      </div>
    </Sec>
  )],

  // ---------- Brand overview ----------
  ["overview", "Brand overview", () => <Cover sec="overview" title={"Brand\noverview"} />],
  ["overview", "About Memrise", (p) => (
    <Sec sec="overview" n={p.n} title="About Memrise" intro="A London-based language app, launched in 2010 as a flashcard and spaced-repetition tool. It has grown into a video-based, AI-assisted platform built around native-speaker content. Its mission: use a language in real life — not just pass a test.">
      <div className="bg-grid g5">{[["70–87M", "registered learners (figures vary by source)"], ["20+", "languages offered"], ["4.8", "App Store rating · 287,000+ ratings"], ["2.67", "out of 5 · user-flow rating (Mobbin)"], ["2018", "last funding round, while competitors scaled"]].map(([n, l]) => <div key={l} className="bg-stat" style={{ minHeight: 130 }}><b>{n}</b><span>{l}</span></div>)}</div>
      <h3 className="bg-h3" style={{ margin: "22px 0 10px" }}>What it offers today</h3>
      <div className="bg-grid g4" style={{ flex: 1 }}>{[["Video lessons", "Short clips of native speakers saying real words and phrases."], ["MemBot", "A chatbot you type or talk to; it corrects you and keeps the chat going."], ["Flashcard review", "Spaced-repetition quizzing — the original 2010 feature, still in the app."], ["AI Buddies", "Grammar, Culture and Translator Buddy — small AI tools added in 2025."]].map(([t, d]) => <Card key={t} title={t} text={d} />)}</div>
    </Sec>
  )],
  ["overview", "Current state", (p) => (
    <Sec sec="overview" n={p.n} title="Current state" intro="Memrise has something its competitors don’t — real people saying real things — but the brand and the app don’t make that strength clear.">
      <div className="bg-grid g2" style={{ flex: 1 }}>
        <Card eyebrow="Behavioral" title="No structure" text="Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop." bg="var(--plum)" dark style={{ justifyContent: "flex-end" }} />
        <Card eyebrow="Positional" title="No clear identity" text="Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real human voices — and has never said so, so it reads as a less fun Duolingo." bg="var(--yellow)" style={{ justifyContent: "flex-end" }} />
      </div>
    </Sec>
  )],
  ["overview", "Pain points", (p) => (
    <Sec sec="overview" n={p.n} title="Pain points" intro="From App Store reviews, Reddit threads and a walk through the current app.">
      <Items items={[["Lost content", "Removing community-made courses in 2024 cut off long-time users who had built their own decks for years."], ["Slow pacing", "Lessons feel slow, with no way to skip ahead."], ["Inconsistent AI", "MemBot and the Buddies read as repetitive and mismatched to the learner’s real level."], ["Unresponsive support", "Slow or missing replies, especially around cancelling and billing."], ["Unstable experience", "Bugs, broken video playback and lost streaks show up again and again in reviews."]]} />
    </Sec>
  )],
  ["overview", "Insights & needs", (p) => (
    <Sec sec="overview" n={p.n} title="Insights & needs" intro="The committed adult learner, 25–40: relocating for work or love, needing client-facing fluency, or reconnecting with a heritage language. Many kept the Duolingo streak and still froze when it counted. They don’t want to be scored — they want to be understood.">
      <Items items={[["Built for serious learners", "Not a gamified app for dabbling — it’s for people who actually want to speak."], ["AI as a guide, not the teacher", "AI sets up and tailors the plan. People do the teaching."], ["Real conversations, real context", "No random drills. Practice is built around real situations with stakes and tone."], ["People need people", "A native speaker checking in, not just an algorithm scoring you."]]} />
      <div className="bg-tile pad" style={{ marginTop: "auto", background: "var(--yellow)", padding: "20px 24px" }}>
        <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>The need, in one line</span>
        <div className="bg-quote" style={{ fontSize: 28, marginTop: 6, color: "var(--plum)", maxWidth: "none" }}>Turn Memrise from a passive study app into an active language habit — built around real human voices, daily structure and visible progress.</div>
      </div>
    </Sec>
  )],

  // ---------- Proposal ----------
  ["proposal", "Proposal", () => <Cover sec="proposal" title="Proposal" />],
  ["proposal", "Rebrand strategy", (p) => (
    <Sec sec="proposal" n={p.n} title="Rebrand strategy" intro="From a passive study app to an active speaking habit. Everyone else already owns a lane. The one Memrise has always had — real people, real voices — is the one nobody else can copy.">
      <div className="bg-grid g4">
        {COMPETITORS.map(([n, l, c]) => (
          <div key={n} className="bg-card" style={{ background: n === "Memrise" ? "var(--plum)" : undefined, minHeight: 120 }}>
            <span style={{ display: "block", width: 14, height: 14, borderRadius: 4, background: n === "Memrise" ? "var(--yellow)" : c }} />
            <h4 style={n === "Memrise" ? { color: "var(--paper)" } : undefined}>{n}</h4><p style={n === "Memrise" ? { color: "#e9dde3" } : undefined}>{l}</p>
          </div>
        ))}
      </div>
      <div className="bg-tile pad" style={{ marginTop: 8, flex: 1, background: "var(--yellow)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <span className="bg-eyebrow" style={{ color: "var(--plum)" }}>Brand story</span>
        <div className="bg-quote" style={{ marginTop: 10, fontSize: 52, color: "var(--plum)" }}>Duolingo teaches you to play. Memrise teaches you to talk.</div>
      </div>
    </Sec>
  )],
  ["proposal", "Strategic goals", (p) => (
    <Sec sec="proposal" n={p.n} title="Strategic goals" intro="Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Memrise is for the conversations that come after hello.">
      <div className="bg-grid g3" style={{ flex: 1 }}>
        {[["Features", "Goal-based onboarding. Short daily sessions sized for real attention spans. Real-world milestones instead of XP. A defined outcome with an end point."], ["Mood & tone", "Real faces and voices as the visual signature. An editorial serif identity that signals grown-up, not gamified. Encouraging notifications instead of guilt."], ["Proof", "Human feedback in the loop. AI as a guide, never the teacher."]].map(([t, d]) => <Card key={t} eyebrow="Strategic goal" title={t} text={d} />)}
      </div>
    </Sec>
  )],
  ["proposal", "Mission", (p) => (
    <Sec sec="proposal" n={p.n} title="Mission">
      <div className="bg-tile pad" style={{ background: "var(--plum)", flex: 1, display: "flex", alignItems: "flex-end", padding: 32 }}>
        <div className="bg-quote" style={{ color: "var(--paper)", fontSize: 50, maxWidth: "none" }}>Memrise exists for the conversations that come after hello. We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood.</div>
      </div>
    </Sec>
  )],
  ["proposal", "Key words", (p) => (
    <Sec sec="proposal" n={p.n} title="Key words" intro="Five words we’re taking forward.">
      <div className="bg-grid g5" style={{ flex: 1 }}>
        {KW.map(([w, d], i) => (
          <div key={w} className="bg-card" style={{ background: KW_COLORS[i], justifyContent: "space-between" }}>
            <span className="bg-num" style={{ color: i === 3 ? "#d9c6cf" : "var(--plum)" }}>{String(i + 1).padStart(2, "0")}</span>
            <div><h4 style={{ color: i === 3 ? "var(--paper)" : "var(--plum)", fontSize: 32 }}>{w}</h4><p style={{ color: i === 3 ? "#e9dde3" : "var(--plum)" }}>{d}</p></div>
          </div>
        ))}
      </div>
    </Sec>
  )],
  ["proposal", "Tagline", (p) => (
    <Sec sec="proposal" n={p.n} title="Tagline" intro="The line that positions Memrise for committed learners — going past the basics. Set in FAIRE Octave, sentence case, with the full stop.">
      <div className="bg-tile" style={{ flex: 1, ...center, background: "#f3f2ec" }}>
        <div className="bg-quote" style={{ fontSize: 104, color: "#222121", maxWidth: "none" }}>More than hello.</div>
      </div>
      <div className="bg-grid g2" style={{ height: 150 }}>
        <Fig src="/brand/supporting-line.webp" cap="Supporting line — “Seriously. You can go past ‘gracias’.”" contain bg="#f3f2ec" />
        <Fig src="/brand/hellos.webp" cap="Hello, in many languages — the multilingual texture" contain bg="#f3f2ec" />
      </div>
    </Sec>
  )],
  ["proposal", "Voice", (p) => (
    <Sec sec="proposal" n={p.n} title="Voice" intro="Same lessons, two voices. Learners pick one in onboarding and can switch any time in Profile › Tone.">
      <div className="bg-grid g2" style={{ flex: 1 }}>
        <Card eyebrow="Tone" title="Warm & educational" text="Encouraging and clear — explains why, celebrates progress." bg="var(--plum)" dark style={{ justifyContent: "flex-end" }}>
          <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(254,255,248,.08)", color: "var(--paper)", fontFamily: "var(--ko)", fontSize: 18 }}>Nice — 포장 means “to go.” You’ll say it at every café counter.</p>
        </Card>
        <Card eyebrow="Tone" title="Sarcastic but supportive" text="Like an auntie — teases you to keep going because she believes you can." bg="var(--yellow)" style={{ justifyContent: "flex-end" }}>
          <p style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(67,11,39,.08)", color: "var(--plum)", fontFamily: "var(--ko)", fontSize: 18 }}>포장. Again? Honey, this is the fourth time. Say it like you mean it.</p>
        </Card>
      </div>
    </Sec>
  )],
  ["proposal", "Who it’s for", (p) => (
    <Sec sec="proposal" n={p.n} title="Who it’s for" intro="Three people with a real reason and a real date. The prototype follows the first one — Korean, Seoul.">
      <div className="bg-grid g3" style={{ flex: 1 }}>
        {[["The young international student", "Korean · moving to Seoul", "A semester at Yonsei. Wants to order food alone, ride the subway and actually talk to a roommate — not just survive."], ["The relocating professional", "French · moving to Lyon", "Moving for work. Needs to handle a lease, a bank and client small talk in a language she studied once and froze in."], ["The long-term traveler", "Any language · months abroad", "Not a two-week tourist. Wants to be the person who can ask, joke and say thanks properly in every place they stay."]].map(([t, s, d]) => <Card key={t} eyebrow={s} title={t} text={d} style={{ justifyContent: "flex-end" }} />)}
      </div>
    </Sec>
  )],
  ["proposal", "User scenarios", (p) => (
    <Sec sec="proposal" n={p.n} title="User scenarios" intro="The moments the rebrand is built around. Each one is playable in the prototype.">
      <div className="bg-grid g4" style={{ flex: 1 }}>
        {[["Tell the app your life", "One open question — what’s happening in your life? AI builds a plan that counts down to the date you’ll need it.", "02-onboarding-where"], ["Rehearse with a local", "Watch a local say it, say it back, build the line, then handle the curveball.", "22-scene-listen"], ["Take it with you", "Every rehearsed line becomes a pocket card, pinned to your lock screen the day you need it.", "31-review-prompt"], ["Speaking room", "A live room with other learners: speak, get a gentle fix, play quick word games.", "40-live-room"]].map(([t, d, img], i) => (
          <div key={t} className="bg-card" style={{ display: "grid", gap: 6, gridTemplateRows: "auto auto auto 1fr" }}>
            <span className="bg-num">{`Scenario ${i + 1}`}</span><h4 style={{ margin: 0, fontSize: 20 }}>{t}</h4><p style={{ fontSize: 13.5, lineHeight: "19px" }}>{d}</p>
            <div style={{ display: "grid", justifyItems: "center", alignItems: "end", minHeight: 0 }}><div className="bg-phone" style={{ height: 200, width: 190 * 420 / 912 + 10 }}><img src={`/brand/screens/${img}.webp`} alt={t} /></div></div>
          </div>
        ))}
      </div>
    </Sec>
  )],
  ["proposal", "IA", (p) => (
    <Sec sec="proposal" n={p.n} title="IA & user flow" intro="Four tabs, a first-run onboarding, and system surfaces outside the app. The structure follows the learner’s calendar: the situations they’ll face, in the order they’ll face them.">
      <Fig src="/brand/ia-map.webp" cap="IA map — onboarding, the tabs, and outside the app" contain bg="#fff" />
    </Sec>
  )],
  ["proposal", "User flow", (p) => (
    <Sec sec="proposal" n={p.n} title="User flow" intro="From first open to ready in real life.">
      <Fig src="/brand/user-flow.webp" cap="User flow — from first open to ready in real life" contain bg="#fff" />
    </Sec>
  )],
  ["proposal", "Lesson flow", (p) => (
    <Sec sec="proposal" n={p.n} title="Lesson flow" intro="One scene, Memrise today (A) vs. the rebrand (B), plus the language layer.">
      <Fig src="/brand/lesson-flow.webp" cap="Lesson flow — Memrise today (A) vs. the rebrand (B)" contain bg="#fff" />
    </Sec>
  )],

  // ---------- Brand identity ----------
  ["identity", "Brand identity", () => <Cover sec="identity" title={"Brand\nidentity"} />],
  ["identity", "Logo", (p) => (
    <Sec sec="identity" n={p.n} title="Logo" intro="The speech-bubble mark. Its tail is the shape carried throughout the app — in cards, headers and posters. Yellow bubble over plum, and yellow over tomato for dark backgrounds.">
      <div className="bg-grid g3" style={{ flex: 1 }}>
        <figure className="pr-fig"><div className="bg-tile" style={center}><Mark size={150} /></div><figcaption className="bg-cap">mark · on cream</figcaption></figure>
        <figure className="pr-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Mark size={150} bottom="#EC4E32" /></div><figcaption className="bg-cap">mark · on plum</figcaption></figure>
        <Fig src="/brand/logo-construction.webp" cap="mark · construction grid" contain />
      </div>
    </Sec>
  )],
  ["identity", "Origin & lockups", (p) => (
    <Sec sec="identity" n={p.n} title="Origin & lockups" intro="The mark sits over the lowercase m of the wordmark: a letter that becomes a speech bubble. Horizontal is the primary lockup; stacked is for square and narrow spaces.">
      <Fig src="/brand/logo-origin.webp" cap="the m, and the bubble that grows out of it" contain h={150} />
      <div className="bg-grid g4" style={{ flex: 1, marginTop: 12 }}>
        <figure className="pr-fig"><div className="bg-tile" style={center}><Lockup size={50} /></div><figcaption className="bg-cap">horizontal · on cream</figcaption></figure>
        <figure className="pr-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Lockup size={50} dark /></div><figcaption className="bg-cap">horizontal · on plum</figcaption></figure>
        <figure className="pr-fig"><div className="bg-tile" style={center}><Lockup size={80} stacked /></div><figcaption className="bg-cap">stacked · on cream</figcaption></figure>
        <figure className="pr-fig"><div className="bg-tile" style={{ ...center, background: "var(--plum)" }}><Lockup size={80} stacked dark /></div><figcaption className="bg-cap">stacked · on plum</figcaption></figure>
      </div>
    </Sec>
  )],
  ["identity", "Clear space & scale", (p) => (
    <Sec sec="identity" n={p.n} title="Clear space & scale" intro="Keep the marked area around each lockup free of other elements — the unit is the height of the bubble’s top half. Below 24px, use the mark alone.">
      <div className="bg-grid g2" style={{ flex: 1 }}>
        <Fig src="/brand/clearspace-h.webp" cap="horizontal · clear space" contain />
        <Fig src="/brand/clearspace-s.webp" cap="stacked · clear space" contain />
      </div>
      <div className="bg-tile" style={{ marginTop: 8, padding: "20px 32px", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 44 }}>
        {[128, 96, 64, 48, 32, 24].map((s) => <div key={s} style={{ display: "grid", justifyItems: "center", gap: 8 }}><Mark size={s * 0.7} /><span className="bg-cap" style={{ margin: 0 }}>{s}px</span></div>)}
      </div>
    </Sec>
  )],
  ["identity", "App icon", (p) => (
    <Sec sec="identity" n={p.n} title="App icon" intro="The mark, alone, in the iOS rounded square — yellow over plum on cream, so it reads at every size and in dark mode.">
      <div className="bg-grid g3" style={{ flex: 1 }}>
        <figure className="pr-fig"><div className="bg-tile" style={{ ...center, background: "linear-gradient(160deg, #b1c2fa, #e1b3e3)" }}><div style={{ display: "grid", justifyItems: "center", gap: 10 }}><AppIcon size={130} /><span style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>Memrise</span></div></div><figcaption className="bg-cap">on the home screen</figcaption></figure>
        <figure className="pr-fig"><div className="bg-tile" style={{ ...center, background: "#1d1c1b" }}><div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>{[110, 70, 44].map((s) => <AppIcon key={s} size={s} dark />)}</div></div><figcaption className="bg-cap">sizes · dark mode</figcaption></figure>
        <Fig src="/brand/screens/01-onboarding-welcome.webp" cap="first open — the welcome screen" bg="#f3f4ef" pos="top" />
      </div>
    </Sec>
  )],
  ["identity", "Color", () => <Cover sec="identity" c={{ bg: "#E1B3E3", fg: "#111111" }} top="Brand identity" title="Color" />],
  ["identity", "Palette", (p) => (
    <Sec sec="identity" n={p.n} title="Palette" intro="Less colorful, more polished. Plum and cream carry the brand; yellow and tomato do the talking; lilac and periwinkle keep lessons easy to tell apart. Cream is the page, plum is the ink.">
      <div className="bg-grid g5" style={{ flex: 1 }}>
        {[["Plum", "#430B27", "Brand, dark backgrounds"], ["Yellow", "#FFCF00", "Accent, highlights"], ["Tomato", "#EC4E32", "Accent, CTAs & highlights"], ["Lilac", "#E1B3E3", "Soft backgrounds, tags"], ["Periwinkle", "#B1C2FA", "Soft backgrounds, info"]].map(([n, h, u]) => (
          <div key={n} className="bg-sw" style={{ display: "flex", flexDirection: "column" }}><div className="bg-sw-chip" style={{ flex: 1, minHeight: 0, background: h, color: lum(h) < 0.2 ? "#FEFFF8" : "#222121" }}><b>{n}</b><span>{u}</span></div><div className="bg-sw-meta"><div className="r"><span>HEX</span><span>{h}</span></div></div></div>
        ))}
      </div>
      <div className="bg-grid g5" style={{ marginTop: 8 }}>
        {[["Ink", "#222121"], ["Text", "#524D48"], ["Cream", "#F3F4EF"], ["Khaki", "#E1DED1"], ["Paper", "#FEFFF8"]].map(([n, h]) => (
          <div key={n} className="bg-sw"><div className="bg-sw-chip" style={{ minHeight: 64, background: h, color: lum(h) < 0.2 ? "#FEFFF8" : "#222121", boxShadow: "inset 0 0 0 1px #e8e5de", flexDirection: "row", alignItems: "flex-end" }}><b>{n}</b><span style={{ marginLeft: "auto" }}>{h}</span></div></div>
        ))}
      </div>
      <div style={{ display: "flex", height: 16, borderRadius: 4, overflow: "hidden", marginTop: 10 }}>
        {[["#F3F4EF", 50], ["#430B27", 22], ["#FFCF00", 12], ["#E1B3E3", 6], ["#B1C2FA", 5], ["#EC4E32", 5]].map(([c, v]) => <div key={c} style={{ flex: v, background: c, boxShadow: c === "#F3F4EF" ? "inset 0 0 0 1px #e3e1d8" : undefined }} />)}
      </div>
    </Sec>
  )],
  ["identity", "Pairings & lesson colors", (p) => (
    <Sec sec="identity" n={p.n} title="Pairings & lesson colors" intro="Approved text and background pairs with their WCAG contrast — and one color per kind of practice, so learners know what a scene asks before they read a word.">
      <div className="bg-grid" style={{ gridTemplateColumns: "repeat(8, minmax(0, 1fr))", flex: 1 }}>
        {[["#F3F4EF", "#430B27", "Cream on Plum"], ["#FFCF00", "#430B27", "Yellow on Plum"], ["#222121", "#F3F4EF", "Ink on Cream"], ["#430B27", "#F3F4EF", "Plum on Cream"], ["#430B27", "#FFCF00", "Plum on Yellow"], ["#222121", "#E1B3E3", "Ink on Lilac"], ["#222121", "#B1C2FA", "Ink on Periwinkle"], ["#222121", "#EC4E32", "Ink on Tomato"]].map(([f, b, n]) => (
          <div key={n} className="bg-sw" style={{ display: "flex", flexDirection: "column" }}>
            <div className="bg-sw-chip" style={{ flex: 1, minHeight: 0, background: b, color: f, fontFamily: "var(--serif)", fontSize: 40, lineHeight: 1, alignItems: "center", justifyContent: "center", boxShadow: "inset 0 0 0 1px #e8e5de" }}>Aa</div>
            <div className="bg-sw-meta"><span style={{ color: "#4a4640" }}>{n}</span><span>{ratio(f, b).toFixed(1)}:1</span></div>
          </div>
        ))}
      </div>
      <div className="bg-grid g4" style={{ marginTop: 10 }}>
        {[["Listen", "#B1C2FA", "Hear a local say it"], ["Speak", "#FFCF00", "Say it out loud"], ["Read", "#E1B3E3", "Read the Hangul"], ["Write", "#EF6B4D", "Trace and write it"]].map(([n, h, d]) => (
          <div key={n} className="bg-card" style={{ background: "#f3f2ec", flexDirection: "row", alignItems: "center", gap: 12, padding: "14px 16px" }}>
            <span style={{ display: "inline-flex", height: 26, padding: "0 12px", borderRadius: 15, background: h, alignItems: "center", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", color: "#430B27" }}>{n.toUpperCase()}</span><p>{d}</p>
          </div>
        ))}
      </div>
    </Sec>
  )],
  ["identity", "Typography", () => <Cover sec="identity" c={{ bg: "#B1C2FA", fg: "#111111" }} top="Brand identity" title="Typography" />],
  ["identity", "Typefaces", (p) => (
    <Sec sec="identity" n={p.n} title="Typefaces" intro="FAIRE Octave for the brand’s voice, DM Sans for the English interface, Noto Sans for every other script, and Columba for every number. Sizes follow Apple’s iOS text styles.">
      <div className="bg-grid g4" style={{ flex: 1 }}>
        {[["FAIRE Octave", "var(--serif)", "Display", "Headlines, taglines and brand moments. Editorial and grown-up.", "More than hello.", "var(--plum)", "#f3f2ec"],
          ["DM Sans", "var(--dm)", "UI · English", "Buttons, body copy and labels. Quiet, round and very readable.", "Start learning", "var(--paper)", "var(--plum)"],
          ["Noto Sans KR", "var(--ko)", "UI · every other script", "Same scale as DM Sans — Korean, Japanese, Arabic and more.", "안녕하세요", "var(--plum)", "var(--yellow)"],
          ["Columba", "var(--columba)", "Numbers", "The countdown, streaks and scores — warmer and steadier at big sizes.", "42 days", "var(--plum)", "var(--lilac)"]].map(([n, f, role, d, s, fg, bg]) => (
          <div key={n} className="bg-card" style={{ background: bg, display: "grid", gap: 10, alignContent: "space-between" }}>
            <div><span className="bg-eyebrow" style={{ color: fg, opacity: .7 }}>{role}</span><div style={{ fontFamily: f, fontSize: 24, color: fg, marginTop: 4 }}>{n}</div></div>
            <div style={{ fontFamily: f, fontSize: 46, lineHeight: 1, color: fg, letterSpacing: "-0.02em" }}>{s}</div>
            <div><div style={{ fontFamily: f, fontSize: 16, color: fg, opacity: .8 }}>Aa Bb Cc 123 · 가나다</div><p style={{ color: fg, opacity: .85, marginTop: 8 }}>{d}</p></div>
          </div>
        ))}
      </div>
    </Sec>
  )],
  ["identity", "Type scale & Korean", (p) => (
    <Sec sec="identity" n={p.n} title="Type scale & Korean" intro="Every text snaps to one step of Apple’s Dynamic Type table. Hangul runs on Noto Sans KR with roomier leading; romanization sits underneath, then fades as the learner levels up.">
      <div className="bg-grid g2" style={{ flex: 1 }}>
        <div className="bg-tile pad" style={{ display: "grid", alignContent: "space-between" }}>
          {[[80, "Countdown number", "42 days"], [48, "Hero titles", "coffee order"], [34, "Screen headings", "coffee order"], [24, "Card titles", "coffee order"], [17, "Quotes, italics", "coffee order"]].map(([s, r, t]) => (
            <div key={s} style={{ display: "grid", gridTemplateColumns: "56px 140px 1fr", alignItems: "baseline", borderBottom: "1px solid var(--line)", paddingBottom: 6 }}>
              <span className="bg-cap" style={{ margin: 0 }}>{s}pt</span><span className="bg-cap" style={{ margin: 0 }}>{r}</span>
              <span style={{ fontFamily: s === 80 ? "var(--columba)" : "var(--serif)", fontSize: s * 0.7, lineHeight: 1, letterSpacing: "-0.014em" }}>{t}</span>
            </div>
          ))}
        </div>
        <div className="bg-tile pad" style={{ background: "#f3f2ec", display: "grid", alignContent: "center", gap: 6 }}>
          <div style={{ fontFamily: "var(--ko)", fontSize: 30, lineHeight: 1.4, color: "var(--plum)" }}>아이스 아메리카노 한 잔 주세요.</div>
          <div style={{ fontSize: 15, color: "var(--ink2)" }}>a-i-seu a-me-ri-ka-no han jan ju-se-yo</div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: "var(--plum)", marginTop: 6 }}>“One iced americano, please.”</div>
          <div style={{ display: "flex", gap: 24, marginTop: 28 }}>{[["안녕하세요", "Korean"], ["こんにちは", "Japanese"], ["مرحبا", "Arabic"]].map(([w, l]) => <div key={l}><div style={{ fontFamily: "var(--ko)", fontSize: 22 }}>{w}</div><span className="bg-cap">{l} · Noto Sans</span></div>)}</div>
        </div>
      </div>
    </Sec>
  )],
  ["identity", "Brand elements", () => <Cover sec="identity" c={{ bg: "#EC4E32", fg: "#FEFFF8", bubbles: true }} top="Brand identity" title={"Brand\nelements"} />],
  ["identity", "The bubble tail", (p) => (
    <Sec sec="identity" n={p.n} title="The bubble tail" intro="The tail of the logo’s speech bubble is the brand’s signature shape. It cuts into photos, holds headlines and turns cards into things people say.">
      <div className="bg-grid" style={{ gridTemplateColumns: "1.3fr 1fr 1fr 1fr", flex: 1 }}>
        <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 8, minHeight: 0 }}>
          <div className="bg-tile" style={{ background: "var(--plum)", display: "flex", alignItems: "flex-end" }}><svg viewBox="0 0 420 200" style={{ display: "block", width: "100%" }}><path d={TAIL} fill="#FFCF00" /></svg></div>
          <div className="bg-tile" style={{ background: "#f3f2ec", padding: 18, display: "grid", gap: 12, alignContent: "center" }}>
            {[["#FFCF00", "커피 한 잔 주세요."], ["#E1B3E3", "포장이요!"], ["#430B27", "네, 잠시만요."]].map(([c, t], i) => (
              <div key={t} style={{ justifySelf: i === 2 ? "end" : "start", position: "relative" }}>
                <div style={{ background: c, color: i === 2 ? "#FEFFF8" : "#430B27", padding: "8px 14px", borderRadius: 14, fontFamily: "var(--ko)", fontSize: 15 }}>{t}</div>
                <svg width="20" height="12" viewBox="0 0 28 16" style={{ position: "absolute", top: "100%", [i === 2 ? "right" : "left"]: 16, transform: i === 2 ? "scaleX(-1)" : undefined }}><path d="M0 0H28C18 0 9 4 0 16Z" fill={c} /></svg>
              </div>
            ))}
          </div>
        </div>
        <Fig src="/brand/poster-02.webp" cap="the tail cutting into a photo" />
        <Fig src="/brand/poster-13.webp" cap="bubbles as graphic shapes" />
        <Fig src="/brand/poster-06.webp" cap="the tail as a frame" />
      </div>
    </Sec>
  )],
  ["identity", "Marks & photography", (p) => (
    <Sec sec="identity" n={p.n} title="Hand-drawn marks & photography" intro="Circles, underlines and arrows — like a teacher’s pen on a page, one or two per layout. Photos show real people mid-conversation, in warm daylight. Never mascots.">
      <div className="bg-grid g5" style={{ flex: 1 }}>
        <Fig src="/brand/poster-04.webp" cap="underline · Memorize it." />
        <Fig src="/brand/poster-08.webp" cap="brackets and loops" />
        <Fig src="/brand/poster-14.webp" cap="arrow and squiggle" />
        <Fig src="/brand/poster-03.webp" cap="mid-laugh, close" />
        <Fig src="/brand/poster-07.webp" cap="in the city, in motion" />
      </div>
    </Sec>
  )],
  ["identity", "Icons & corners", (p) => (
    <Sec sec="identity" n={p.n} title="Iconography & corners" intro="24 × 24 filled glyphs with soft corners — no strokes anywhere in the UI. iOS continuous corners: pills for actions, 20px for cards, 30px+ for big surfaces.">
      <div className="bg-grid g2" style={{ flex: 1 }}>
        {[["#f3f2ec", "var(--plum)"], ["var(--plum)", "var(--paper)"]].map(([bg, fg], k) => (
          <div key={k} className="bg-tile pad" style={{ background: bg, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18, justifyItems: "center", alignContent: "center" }}>
            {["home", "lessons", "cards", "chat", "mic", "play", "plus", "check", "send", "lock", "back", "next"].map((n) => <span key={n} style={{ color: fg }}><Icon name={n} size={34} /></span>)}
          </div>
        ))}
      </div>
      <div className="bg-grid g3" style={{ marginTop: 8 }}>
        {[["Pill", 999, 40], ["Card · 20", 20, 80], ["Sheet · 30", 30, 80]].map(([l, r, h]) => (
          <figure key={l} className="bg-fig"><div className="bg-tile pad" style={{ display: "grid", placeItems: "center", minHeight: 110 }}><div style={{ width: "80%", height: h, borderRadius: r, background: "var(--yellow)" }} /></div><figcaption className="bg-cap">{l}</figcaption></figure>
        ))}
      </div>
    </Sec>
  )],

  // ---------- Applications ----------
  ["apps", "Applications", () => <Cover sec="apps" title="Applications" />],
  ["apps", "Posters", (p) => (
    <Sec sec="apps" n={p.n} title="Posters" intro="Each poster leads with one real moment and one line. Yellow, plum and cream do most of the work; photos carry the warmth.">
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateRows: "1fr 1fr", gridAutoFlow: "column", gridTemplateColumns: "repeat(5, auto)", gap: 8, justifyContent: "space-between" }}>
        {POSTERS.map(([f, c]) => <img key={f} src={`/brand/poster-${f}.webp`} alt={c} style={{ height: "100%", minHeight: 0, aspectRatio: "801 / 1200", objectFit: "cover", borderRadius: 4, display: "block" }} />)}
      </div>
    </Sec>
  )],
  ["apps", "Poster wall", (p) => (
    <Sec sec="apps" n={p.n} title="Out in the world" intro="The brand on walls, on billboards, on the phone in your pocket and on your lock screen.">
      <Fig src="/brand/poster-wall.webp" cap="Poster wall · street mockup" />
    </Sec>
  )],
  ["apps", "Billboards", (p) => (
    <Sec sec="apps" n={p.n} title="Billboards" intro="Wide formats keep the line big and the photo honest. The supporting line — “Seriously. You can go past ‘gracias’.” — lives here.">
      <div className="bg-grid g2" style={{ flex: 1, gridTemplateRows: "1.7fr 1fr" }}>
        <Fig src="/brand/billboard-10.webp" /><Fig src="/brand/billboard-09.webp" /><Fig src="/brand/billboard-11.webp" /><Fig src="/brand/billboard-12.webp" />
      </div>
    </Sec>
  )],
  ["apps", "Hero UI screens", (p) => (
    <Sec sec="apps" n={p.n} title="Hero UI screens" intro="The app as it runs today — cream backgrounds, plum type, one yellow moment per screen, and the bubble tail wherever a photo meets the page.">
      <div className="bg-tile" style={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 28px" }}>
        {[["10-home", "Home · countdown"], ["11-lessons", "Lessons · day by day"], ["22-scene-listen", "Scene · listen"], ["23-scene-speak", "Scene · your turn"], ["12-flashcards", "Flash cards · decks"], ["40-live-room", "Community · speaking room"]].map(([f, c]) => <Phone key={f} src={`/brand/screens/${f}.webp`} h={300} cap={c} />)}
      </div>
    </Sec>
  )],
  ["apps", "Widgets & lock screen", (p) => (
    <Sec sec="apps" n={p.n} title="Widgets & lock screen" intro="The phrase you need next, before you need it. Widgets show the word of the day, today’s lesson, or the countdown and how ready you are.">
      <div className="bg-grid" style={{ gridTemplateColumns: "1fr auto", flex: 1 }}>
        <Fig src="/brand/widgets.webp" cap="Widgets · word, lesson, app — small and large" contain bg="var(--plum)" />
        <div className="bg-tile" style={{ ...center, padding: "0 40px" }}><Phone src="/brand/screens/05-onboarding-widget.webp" h={320} cap="Lock screen · set up in onboarding" /></div>
      </div>
    </Sec>
  )],

  // ---------- Prototype ----------
  ["proto", "Prototype", () => <Cover sec="proto" title="Prototype" />],
  ["proto", "Try it", (p) => (
    <Sec sec="proto" n={p.n} title="Try it" intro="Four scenarios, one live app. This phone is running the actual prototype — tap through it right here.">
      <div className="bg-grid" style={{ gridTemplateColumns: "auto 1fr", gap: 40, flex: 1, minHeight: 0 }}>
        <Phone src="/home" live h={440} />
        <div style={{ display: "grid", alignContent: "end", gap: 8 }}>
          {SCENARIOS.map((s) => <div key={s.n} className="bg-card" style={{ minHeight: 0, flexDirection: "row", alignItems: "baseline", gap: 14, padding: "14px 16px" }}><span className="bg-num">{s.n}</span><h4 style={{ margin: 0 }}>{s.title}</h4></div>)}
          <div className="bg-grid g3" style={{ marginTop: 12 }}>
            {[["Live on the web", "Next.js, deployed on Vercel."], ["Native shell", "SwiftUI + WKWebView, on iPhone Air."], ["Real speech", "Korean text-to-speech and speech recognition."]].map(([t, d]) => <div key={t}><b style={{ fontWeight: 500, fontSize: 14 }}>{t}</b><p className="bg-cap" style={{ marginTop: 2 }}>{d}</p></div>)}
          </div>
        </div>
      </div>
    </Sec>
  )],
  ...SCENARIOS.map((s) => ["proto", `Scenario ${s.n}`, (p) => (
    <Sec sec="proto" n={p.n}>
      <div className="bg-grid" style={{ gridTemplateColumns: "1fr auto", gap: 32, flex: 1, minHeight: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span className="bg-eyebrow" style={{ marginTop: 18 }}>Scenario {s.n}</span>
          <h2 className="bg-h2" style={{ fontSize: 30, lineHeight: "34px", marginTop: 4 }}>{s.title}</h2>
          <p className="bg-p" style={{ marginTop: 10 }}>{s.text}</p>
          <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
            {s.shots.map(([f, c], i) => <Phone key={f} src={`/brand/screens/${f}.webp`} h={s.shots.length > 6 ? 200 : 250} cap={`${i + 1} · ${c}`} />)}
          </div>
        </div>
        <div style={{ display: "grid", justifyItems: "center", alignContent: "start", gap: 8 }}>
          <Phone src={s.start} live h={510} />
          <a className="bg-cap" href={s.start} target="_blank" rel="noreferrer" style={{ margin: 0, textDecoration: "underline" }}>Open full screen ↗</a>
        </div>
      </div>
    </Sec>
  )]),

  // ---------- Wrap-up ----------
  ["wrap", "Back to the mission", (p) => (
    <Sec sec="wrap" n={p.n} title="Back to the mission" intro="Why the key scenarios support the mission.">
      <div className="bg-tile pad" style={{ background: "var(--plum)", padding: "26px 28px" }}>
        <div className="bg-quote" style={{ color: "var(--paper)", fontSize: 44, maxWidth: "none" }}>Memrise exists for the conversations that come after hello.</div>
      </div>
      <div className="bg-grid g4" style={{ flex: 1 }}>{SCENARIOS.map((s) => <Card key={s.n} eyebrow={`Scenario ${s.n}`} title={s.title} text={s.why} style={{ justifyContent: "flex-end" }} />)}</div>
    </Sec>
  )],
  ["wrap", "AI acknowledgments", (p) => (
    <Sec sec="wrap" n={p.n} title="AI acknowledgments" intro="AI tools used in this project, and what for.">
      <table className="bg-table" style={{ fontSize: 16 }}>
        <thead><tr><th>Tool</th><th>Used for</th></tr></thead>
        <tbody>
          <tr><td style={{ color: "var(--ink)", width: 280 }}>Claude (Anthropic)</td><td>Writing and debugging the prototype code (Next.js) and the iOS shell (SwiftUI); building the guidelines site and this presentation; drafting Korean lesson phrases and placeholder copy, later reviewed.</td></tr>
          <tr><td style={{ color: "var(--ink)" }}>Image generation / editing</td><td>—</td></tr>
          <tr><td style={{ color: "var(--ink)" }}>Other</td><td>—</td></tr>
        </tbody>
      </table>
      <h3 className="bg-h3" style={{ marginTop: "auto" }}>Resources</h3>
      <div className="bg-grid g3">
        {[["Live prototype", "memrise-prototype.vercel.app", "/home"], ["Brand guidelines", "memrise-prototype.vercel.app/brand", "/brand"], ["Source code", "github.com/jennaCh0i/memrise-prototype", "https://github.com/jennaCh0i/memrise-prototype"]].map(([k, v, h]) => (
          <a key={k} href={h} target="_blank" rel="noreferrer" className="bg-card" style={{ minHeight: 90 }}><span className="bg-eyebrow">{k}</span><h4 style={{ fontSize: 17 }}>{v} ↗</h4></a>
        ))}
      </div>
    </Sec>
  )],
  ["wrap", "Thank you!", () => <Cover sec="wrap" top="More than hello." title="Thank you!" />],
];

// ---------------- deck shell ----------------
export default function Presentation() {
  const total = SLIDES.length;
  const [i, setI] = useState(0);
  const [box, setBox] = useState(null);
  const [grid, setGrid] = useState(false);
  const [ui, setUi] = useState(true);
  const hideT = useRef();
  const touch = useRef(null);

  const go = useCallback((n) => setI((cur) => {
    const next = Math.max(0, Math.min(total - 1, typeof n === "function" ? n(cur) : n));
    history.replaceState(null, "", `#${next + 1}`);
    return next;
  }), [total]);
  const toggleFull = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.(); };

  useEffect(() => {
    const fromHash = () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n <= total) setI(n - 1); };
    const fit = () => { const s = Math.min(window.innerWidth / W, window.innerHeight / H); setBox({ s, x: (window.innerWidth - W * s) / 2, y: (window.innerHeight - H * s) / 2 }); };
    fromHash(); fit();
    window.addEventListener("resize", fit); window.addEventListener("hashchange", fromHash);
    return () => { window.removeEventListener("resize", fit); window.removeEventListener("hashchange", fromHash); };
  }, [total]);

  useEffect(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); if (!grid) go((c) => c + 1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); if (!grid) go((c) => c - 1); }
      else if (k === "Home") go(0);
      else if (k === "End") go(total - 1);
      else if (k === "g" || k === "G") setGrid((g) => !g);
      else if (k === "Escape") setGrid(false);
      else if (k === "f" || k === "F") toggleFull();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, grid, total]);

  // the controls fade while presenting; moving the mouse brings them back
  useEffect(() => {
    const wake = () => { setUi(true); clearTimeout(hideT.current); hideT.current = setTimeout(() => setUi(false), 2200); };
    wake(); window.addEventListener("mousemove", wake);
    return () => { window.removeEventListener("mousemove", wake); clearTimeout(hideT.current); };
  }, []);

  const [sec, , render] = SLIDES[i];
  return (
    <div className="dk"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go((c) => c + (dx < 0 ? 1 : -1)); touch.current = null; }}>
      {box && (
        <div className="dk-stage" style={{ left: box.x, top: box.y, transform: `scale(${box.s})` }}>
          <div key={i} style={{ position: "absolute", inset: 0 }}>{render({ n: i + 1 })}</div>
        </div>
      )}
      <div className="dk-bar" style={{ width: `${((i + 1) / total) * 100}%` }} />
      <div className={`dk-ui${ui && !grid ? "" : " hide"}`}>
        <button aria-label="Previous slide" onClick={() => go((c) => c - 1)}><Icon name="back" size={18} /></button>
        <span className="ct">{i + 1} / {total}</span>
        <button aria-label="Next slide" onClick={() => go((c) => c + 1)}><Icon name="next" size={18} /></button>
        <button onClick={() => setGrid(true)}>Slides</button>
        <button onClick={toggleFull}>Full screen</button>
        <a href="/brand">Guidelines ↗</a>
      </div>
      {grid && (
        <div className="dk-grid" onClick={() => setGrid(false)}>
          <div className="dk-grid-head"><b>Memrise · Presentation</b><span>{SECTIONS[sec].name} · press G or Esc to close</span></div>
          <div className="dk-grid-list">
            {SLIDES.map(([s, label], k) => {
              const isCover = k === 0 || label === SECTIONS[s].name;
              const c = SECTIONS[s].cover;
              return (
                <button key={k} className={k === i ? "on" : ""} style={{ background: isCover ? c.bg : "#ebebeb", color: isCover ? c.fg : "#111" }} onClick={(e) => { e.stopPropagation(); go(k); setGrid(false); }}>
                  <span className="n">{String(k + 1).padStart(2, "0")} · {SECTIONS[s].name}</span><span className="t">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
