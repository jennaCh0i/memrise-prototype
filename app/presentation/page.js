"use client";
// Memrise — final presentation as a website.
// Slide order follows the CD5 Figma Slides template (Brand overview → Proposal → Brand identity →
// Applications → Prototype → Wrap-up); all content is taken from the brand guidelines at /brand.
// Keys: ← → / space / PageUp PageDown to move, Home/End, G or Esc for the slide grid, F for full screen.
import { useCallback, useEffect, useRef, useState } from "react";
import { Mark, Lockup } from "../brand/kit";
import Icon from "@/components/Icons";

const W = 1920, H = 1080;
const PLUM = "#430B27", YELLOW = "#FFCF00", TOMATO = "#EC4E32", LILAC = "#E1B3E3", PERI = "#B1C2FA", CREAM = "#F3F4EF", PAPER = "#FEFFF8", INK = "#222121", KHAKI = "#E1DED1";
// the logo bubble's tail — a third of the way in, sweeping right
const TAIL = "M0 0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420V200H0Z";

const SECTIONS = {
  intro: { name: "Introduction", dot: YELLOW },
  overview: { n: "01", name: "Brand overview", dot: PLUM },
  proposal: { n: "02", name: "Proposal", dot: YELLOW },
  identity: { n: "03", name: "Brand identity", dot: LILAC },
  apps: { n: "04", name: "Applications", dot: TOMATO },
  proto: { n: "05", name: "Prototype", dot: PERI },
  wrap: { n: "06", name: "Wrap-up", dot: PLUM },
};

// ---------------- building blocks ----------------
function Content({ sec, title, lede, bg = CREAM, fg = PLUM, children, n, total }) {
  const S = SECTIONS[sec];
  return (
    <div className="dk-slide" style={{ background: bg, color: fg }}>
      <div className="dk-head" style={{ color: fg, opacity: 0.75 }}>
        <span className="sec"><span className="dot" style={{ background: S.dot === bg ? fg : S.dot }} />{S.name}</span>
        <Lockup size={30} dark={bg === PLUM || bg === INK} ink={bg === PLUM || bg === INK ? CREAM : PLUM} />
      </div>
      {title && <h2 className="dk-title">{title}</h2>}
      {lede && <p className="dk-lede" style={{ color: fg === PLUM ? "#524d48" : fg, opacity: fg === PLUM ? 1 : 0.85 }}>{lede}</p>}
      <div className="dk-body">{children}</div>
      <div className="dk-foot" style={{ color: fg, opacity: 0.55 }}><span>memrise · more than hello.</span><span className="n">{String(n).padStart(2, "0")} / {total}</span></div>
    </div>
  );
}

function Divider({ sec, title, bg, fg, tail, img }) {
  const S = SECTIONS[sec];
  return (
    <div className="dk-slide dk-div" style={{ background: bg, color: fg }}>
      {img && <><img src={img} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 35%, rgba(0,0,0,.55))" }} /></>}
      {tail && <svg className="dk-tail" viewBox="0 0 420 200" style={{ left: "auto", right: 0, width: 1240, bottom: -190 }}><path d={TAIL} fill={tail} /></svg>}
      <div className="dk-head" style={{ color: fg, position: "relative", zIndex: 1 }}>
        <span className="idx">{S.n}</span>
        <Lockup size={30} dark={bg !== CREAM && bg !== YELLOW && bg !== LILAC} ink={fg} />
      </div>
      <h1 className="big" style={{ marginTop: "auto", marginBottom: tail ? 440 : 0 }}>{title}</h1>
    </div>
  );
}

const Card = ({ k, title, text, bg = PAPER, fg, style, children }) => (
  <div className="dk-card" style={{ background: bg, color: fg, ...style }}>
    {k && <span className={/^\d+$/.test(k) ? "dk-num" : "dk-eyebrow"} style={{ marginBottom: "auto", paddingBottom: 16, ...(fg ? { color: fg, opacity: 0.7 } : {}) }}>{k}</span>}
    {title && <h3>{title}</h3>}
    {text && <p style={fg ? { color: fg, opacity: 0.85 } : undefined}>{text}</p>}
    {children}
  </div>
);
const Grid = ({ cols, gap = 24, style, children }) => <div className="dk-row" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap, ...style }}>{children}</div>;
const Fig = ({ src, cap, fit = "cover", bg = "transparent", pos, style }) => (
  <figure className="dk-fig" style={style}>
    <div style={{ background: bg }}><img src={src} alt={cap || ""} className="dk-img" style={{ objectFit: fit, objectPosition: pos, borderRadius: 0 }} /></div>
    {cap && <figcaption>{cap}</figcaption>}
  </figure>
);
const Phone = ({ src, live, cap, h }) => (
  <figure className="dk-fig" style={{ height: h, alignItems: "center" }}>
    <div className="dk-phone" style={{ flex: 1, height: "auto" }}>{live ? <iframe src={src} title={cap || "Memrise prototype"} /> : <img src={src} alt={cap || ""} />}</div>
    {cap && <figcaption style={{ textAlign: "center" }}>{cap}</figcaption>}
  </figure>
);
const Strip = ({ shots, h }) => (
  <div style={{ display: "flex", gap: 18, height: h, justifyContent: "flex-start" }}>
    {shots.map(([f, c], i) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={`${i + 1} · ${c}`} />)}
  </div>
);
function AppIcon({ size, dark }) {
  return <div style={{ width: size, height: size, borderRadius: size * 0.225, background: dark ? "#2a2a28" : CREAM, display: "grid", placeItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,.18)" }}><Mark size={size * 0.62} bottom={dark ? TOMATO : "#4F002B"} /></div>;
}
const lum = (h) => { const n = parseInt(h.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---------------- content ----------------
const SCENARIOS = [
  { n: 1, title: "Tell the app your life", start: "/onboarding?step=0",
    text: "Hana is moving to Seoul for a semester. Instead of picking a level from a dropdown, she writes what’s happening in her life. Memrise reads it, picks the situations that matter, and builds a plan that counts down to her flight.",
    why: "starts from the learner’s reason, not a level — so every lesson is a conversation they’ll actually have.",
    shots: [["01-onboarding-welcome", "Welcome"], ["02-onboarding-where", "Where it takes you"], ["03-onboarding-trip", "Your trip"], ["04-onboarding-plan", "Your plan"], ["10-home", "Home · 42 days"]] },
  { n: 2, title: "Rehearse with a local", start: "/lesson/coffee-order/make-it-yours",
    text: "Day 13: coffee order. She makes the scene hers, watches the barista, says the line back, builds it word by word, hears 보·포·뽀 slowly, and handles the curveball — “드시고 가세요?”",
    why: "teaches language the way people speak it, from the people who speak it.",
    shots: [["20-make-it-yours", "Make it yours"], ["21-lesson-detail", "5 scenes"], ["22-scene-listen", "Listen"], ["23-scene-speak", "Speak"], ["24-scene-build", "Build the line"], ["25-scene-slowly", "Hear it slowly"], ["26-scene-curveball", "Curveball"], ["27-scene-done", "Scene done"]] },
  { n: 3, title: "Pocket cards", start: "/flashcards",
    text: "Every line she rehearsed becomes a card. Twelve are due today: see the English, say the Korean, reveal, and write the hard ones by hand. The phrase she needs tomorrow goes on her lock screen.",
    why: "put the right phrase in their hand the day they need it — so they arrive ready.",
    shots: [["12-flashcards", "Decks"], ["30-deck", "Coffee order deck"], ["31-review-prompt", "In Korean?"], ["32-review-reveal", "Reveal"], ["33-review-write", "Write it"], ["34-review-done", "12 cards, done."]] },
  { n: 4, title: "Speaking room", start: "/community/live",
    text: "People need people. A live room with a prompt, a timer and a turn order: she speaks (or types), sees her words as a transcript with a gentle fix, and plays quick word games with other learners.",
    why: "keeps people in the loop: real voices, real feedback, not just an algorithm scoring you.",
    shots: [["13-community", "Community"], ["40-live-room", "Live room"], ["41-question", "Ask a native"], ["14-play", "Play"], ["42-relay", "Word relay"]] },
];
const POSTERS = [["01", "memrise, unscripted"], ["02", "Learn the words that locals live by."], ["03", "Get the joke!"], ["04", "Memorize it. Memrise it. Master it."], ["05", "For conversations that change direction"], ["06", "For everyday life"], ["07", "Real phrases for real moments."], ["08", "Hello · everything in between · Goodbye"], ["13", "Learn → Live it"], ["14", "Practice everyday language."]];

// Each entry: [section, label for the grid, slide]. `p` = { n, total } for the page number.
const SLIDES = [
  // 1 — title
  ["intro", "Memrise", () => (
    <div className="dk-slide" style={{ background: PLUM, color: CREAM, justifyContent: "space-between" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.22, pointerEvents: "none" }}>
        <Mark size={1040} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "-8%", top: "-30%" }} />
        <Mark size={700} top="#8a3a63" bottom="#8a3a63" style={{ position: "absolute", right: "40%", bottom: "-42%" }} />
      </div>
      <div className="dk-head" style={{ color: CREAM, position: "relative" }}><Lockup size={44} dark /><span>communication design 5 · visual ixd</span></div>
      <div style={{ position: "relative" }}>
        <h1 className="big" style={{ fontSize: 250, lineHeight: 0.88, color: YELLOW, letterSpacing: "-0.04em" }}>More than<br />hello.</h1>
        <div style={{ marginTop: 56, display: "flex", gap: 48, fontSize: 28, alignItems: "baseline" }}>
          <span>memrise rebrand</span><span style={{ opacity: 0.7 }}>jenna choi</span><span style={{ opacity: 0.7 }}>fall 2026</span>
          <a href="/brand" target="_blank" rel="noreferrer" style={{ marginLeft: "auto", fontSize: 22, opacity: 0.8, textDecoration: "underline", textUnderlineOffset: 6 }}>resources · brand guidelines ↗</a>
        </div>
      </div>
    </div>
  )],

  // ---------- 01 Brand overview ----------
  ["overview", "Brand overview", () => <Divider sec="overview" title={<>Brand<br />overview</>} bg={PLUM} fg={CREAM} tail={YELLOW} />],
  ["overview", "About", (p) => (
    <Content sec="overview" title="About Memrise" lede="A London-based language app, launched in 2010 as a flashcard and spaced-repetition tool — now video-based and AI-assisted, built around native-speaker content. Its mission: use a language in real life, not just pass a test." {...p}>
      <Grid cols={5} gap={16}>
        {[["70–87M", "registered learners (figures vary by source)"], ["20+", "languages offered"], ["4.8", "app store rating · 287,000+ ratings"], ["2.67", "out of 5 · user-flow rating (mobbin)"], ["2018", "last funding round, while competitors scaled"]].map(([v, l]) => (
          <div key={v} className="dk-card" style={{ padding: "26px 28px", minHeight: 190, justifyContent: "space-between" }}><b className="n" style={{ fontSize: 64, lineHeight: 1, color: PLUM }}>{v}</b><span style={{ fontSize: 20, color: "#6f6a64" }}>{l}</span></div>
        ))}
      </Grid>
      <div className="dk-eyebrow" style={{ margin: "36px 0 14px" }}>what it offers today</div>
      <Grid cols={4} gap={16}>
        {[["Video lessons", "Short clips of native speakers saying real words and phrases.", PERI], ["MemBot", "A chatbot you type or talk to; it corrects you and keeps the chat going.", LILAC], ["Flashcard review", "Spaced-repetition quizzing — the original 2010 feature.", KHAKI], ["AI Buddies", "Grammar, Culture and Translator Buddy — small AI tools added in 2025.", YELLOW]].map(([t, d, c]) => (
          <Card key={t} title={t} text={d} bg={c} style={{ padding: "24px 28px" }} />
        ))}
      </Grid>
    </Content>
  )],
  ["overview", "Current state", (p) => (
    <Content sec="overview" title="Current state" lede="Memrise has something its competitors don’t — real people saying real things — but the brand and the app don’t make that strength clear." {...p}>
      <Grid cols={2} style={{ flex: 1 }}>
        <Card k="behavioral" title="No structure" text="Short attention spans meet a self-paced app with no built-in rhythm. People start strong, drift in week three, then stop." style={{ justifyContent: "flex-end" }} />
        <Card k="positional" title="No clear identity" text="Duolingo owns play, Babbel owns structure, Rosetta Stone owns immersion. Memrise owns real human voices — and has never said so, so it reads as a less fun Duolingo." bg={PLUM} fg={CREAM} style={{ justifyContent: "flex-end" }} />
      </Grid>
    </Content>
  )],
  ["overview", "Pain points", (p) => (
    <Content sec="overview" title="Pain points" lede="From App Store reviews, Reddit threads and a walk through the current app." {...p}>
      <Grid cols={5} gap={16} style={{ flex: 1 }}>
        {[["Lost content", "Removing community-made courses in 2024 cut off long-time users who had built their own decks for years."], ["Slow pacing", "Lessons feel slow, with no way to skip ahead."], ["Inconsistent AI", "MemBot and the Buddies read as repetitive and mismatched to the learner’s real level."], ["Unresponsive support", "Slow or missing replies, especially around cancelling and billing."], ["Unstable experience", "Bugs, broken video playback and lost streaks show up again and again in reviews."]].map(([t, d], i) => (
          <Card key={t} k={String(i + 1).padStart(2, "0")} title={t} text={d} style={{ justifyContent: "space-between" }} />
        ))}
      </Grid>
    </Content>
  )],
  ["overview", "Insights & needs", (p) => (
    <Content sec="overview" title="Insights & needs" lede="The committed adult learner, 25–40: relocating for work or love, needing client-facing fluency, or reconnecting with a heritage language. Many kept the Duolingo streak and still froze when it counted. They don’t want to be scored — they want to be understood." {...p}>
      <Grid cols={4} gap={16} style={{ flex: 1 }}>
        {[["Built for serious learners", "Not a gamified app for dabbling — it’s for people who actually want to speak."], ["AI as a guide, not the teacher", "AI sets up and tailors the plan. People do the teaching."], ["Real conversations, real context", "No random drills. Practice is built around real situations with stakes and tone."], ["People need people", "A native speaker checking in, not just an algorithm scoring you."]].map(([t, d], i) => (
          <Card key={t} k={String(i + 1).padStart(2, "0")} title={t} text={d} style={{ padding: "28px 30px" }} />
        ))}
      </Grid>
      <div style={{ marginTop: 16, borderRadius: 30, background: YELLOW, padding: "26px 36px", display: "flex", gap: 36, alignItems: "baseline" }}>
        <span style={{ fontSize: 20, flex: "none" }}>the need, in one line</span>
        <span className="s" style={{ fontSize: 36, lineHeight: 1.15 }}>Turn Memrise from a passive study app into an active language habit — built around real human voices, daily structure and visible progress.</span>
      </div>
    </Content>
  )],

  // ---------- 02 Proposal ----------
  ["proposal", "Proposal", () => <Divider sec="proposal" title="Proposal" bg={YELLOW} fg={PLUM} tail={PLUM} />],
  ["proposal", "Rebrand strategy", (p) => (
    <Content sec="proposal" title="Rebrand strategy" lede="From a passive study app to an active speaking habit. Everyone else already owns a lane. The one Memrise has always had — real people, real voices — is the one nobody else can copy." {...p}>
      <Grid cols={4} gap={16}>
        {[["Duolingo", "owns play"], ["Babbel", "owns structure"], ["Rosetta Stone", "owns immersion"], ["Memrise", "owns real human voices"]].map(([b, l], i) => (
          <Card key={b} title={b} text={l} bg={i === 3 ? PLUM : PAPER} fg={i === 3 ? YELLOW : undefined} style={{ minHeight: 190, justifyContent: "flex-end" }} />
        ))}
      </Grid>
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end" }}>
        <p className="s" style={{ fontSize: 96, lineHeight: 0.98 }}>Duolingo teaches you to play.<br /><span style={{ color: TOMATO }}>Memrise teaches you to talk.</span></p>
      </div>
    </Content>
  )],
  ["proposal", "Strategic goals", (p) => (
    <Content sec="proposal" title="Three strategic goals" lede="Every serious learner has a reason bigger than a streak: a grandmother, a client, a new city. Memrise is for the conversations that come after hello." {...p}>
      <Grid cols={3} style={{ flex: 1 }}>
        <Card k="01 · features" title="Features" text="Goal-based onboarding. Short daily sessions sized for real attention spans. Real-world milestones instead of XP. A defined outcome with an end point." bg={PERI} />
        <Card k="02 · mood & tone" title="Mood & tone" text="Real faces and voices as the visual signature. An editorial serif identity that signals grown-up, not gamified. Encouraging notifications instead of guilt." bg={LILAC} />
        <Card k="03 · proof" title="Proof" text="Human feedback in the loop. AI as a guide, never the teacher." bg={YELLOW} />
      </Grid>
    </Content>
  )],
  ["proposal", "Mission statement", (p) => (
    <Content sec="proposal" title={null} bg={PLUM} fg={CREAM} {...p}>
      <div className="dk-eyebrow" style={{ color: YELLOW, fontSize: 26, marginTop: 40 }}>mission statement</div>
      <p className="s" style={{ marginTop: 36, fontSize: 112, lineHeight: 0.98, color: CREAM, maxWidth: 1600 }}>Memrise exists for the conversations that come after <span style={{ color: YELLOW }}>hello.</span></p>
      <p style={{ marginTop: "auto", fontSize: 32, lineHeight: 1.35, maxWidth: 1200, opacity: 0.85 }}>We teach language the way people actually speak it, from the people who speak it, so committed learners arrive ready to be understood.</p>
    </Content>
  )],
  ["proposal", "Key attributes", (p) => (
    <Content sec="proposal" title="Key attributes" lede="Five words we’re taking forward." {...p}>
      <Grid cols={5} gap={16} style={{ flex: 1 }}>
        {[["Memorable", "Actual people, actual situations, actual conversations.", YELLOW], ["Human", "Voices and faces, not mascots and points.", LILAC], ["Fearless", "Show up daily, so you’re prepared when it counts.", TOMATO], ["Committed", "Built for people with a reason, not a whim.", PLUM], ["Warm", "Serious about your goal, never cold about you.", PERI]].map(([t, d, c], i) => (
          <Card key={t} k={String(i + 1).padStart(2, "0")} bg={c} fg={c === PLUM ? CREAM : PLUM} style={{ justifyContent: "space-between" }}>
            <div><h3 style={{ fontSize: 56 }}>{t}</h3><p style={{ color: c === PLUM ? CREAM : PLUM, opacity: 0.85 }}>{d}</p></div>
          </Card>
        ))}
      </Grid>
    </Content>
  )],
  ["proposal", "Tagline", (p) => (
    <Content sec="proposal" bg={YELLOW} {...p}>
      <div className="dk-eyebrow" style={{ color: PLUM, fontSize: 26, marginTop: 40, opacity: 0.7 }}>tagline</div>
      <h1 className="s" style={{ fontSize: 250, lineHeight: 0.9, letterSpacing: "-0.045em", marginTop: 16 }}>More than hello.</h1>
      <Grid cols={2} gap={16} style={{ marginTop: "auto", height: 300 }}>
        <Fig src="/brand/supporting-line.webp" fit="contain" bg={PAPER} cap="supporting line — “seriously. you can go past ‘gracias’.”" />
        <Fig src="/brand/hellos.webp" fit="contain" bg={PAPER} cap="hello, in many languages — the multilingual texture" />
      </Grid>
    </Content>
  )],
  ["proposal", "Voice", (p) => (
    <Content sec="proposal" title="Voice" lede="Same lessons, two voices. Learners pick one in onboarding and can switch any time in Profile › Tone." {...p}>
      <Grid cols={2} style={{ flex: 1 }}>
        {[["Warm & educational", "Encouraging and clear — explains why, celebrates progress.", "Nice — 포장 means “to go.” You’ll say it at every café counter.", PERI],
          ["Sarcastic but supportive", "Like an auntie — teases you to keep going because she believes you can.", "포장. Again? Honey, this is the fourth time. Say it like you mean it.", LILAC]].map(([t, d, q, c]) => (
          <Card key={t} k="tone" title={t} text={d} style={{ justifyContent: "space-between" }}>
            <div style={{ position: "relative", marginTop: 40, alignSelf: "flex-start", maxWidth: "88%" }}>
              <div className="keep ko" style={{ background: c, padding: "26px 32px", borderRadius: 30, fontSize: 32, lineHeight: 1.3, color: PLUM }}>{q}</div>
              <svg width="56" height="32" viewBox="0 0 28 16" style={{ position: "absolute", top: "100%", left: "33%" }}><path d="M0 0H28C18 0 9 4 0 16Z" fill={c} /></svg>
            </div>
          </Card>
        ))}
      </Grid>
    </Content>
  )],
  ["proposal", "Who it’s for", (p) => (
    <Content sec="proposal" title="Who it’s for" lede="Three people with a real reason and a real date. The prototype follows the first one — Korean, Seoul." {...p}>
      <Grid cols={3} style={{ flex: 1 }}>
        {[["korean · moving to seoul", "The young international student", "A semester at Yonsei. Wants to order food alone, ride the subway and actually talk to a roommate — not just survive.", YELLOW],
          ["french · moving to lyon", "The relocating professional", "Moving for work. Needs to handle a lease, a bank and client small talk in a language she studied once and froze in.", PAPER],
          ["any language · months abroad", "The long-term traveler", "Not a two-week tourist. Wants to be the person who can ask, joke and say thanks properly in every place they stay.", PAPER]].map(([k, t, d, c]) => (
          <Card key={t} k={k} title={t} text={d} bg={c} style={{ justifyContent: "flex-end" }} />
        ))}
      </Grid>
    </Content>
  )],
  ["proposal", "User scenarios", (p) => (
    <Content sec="proposal" title="User scenarios" lede="The moments the rebrand is built around. Each one is playable in the prototype." {...p}>
      <Grid cols={4} gap={20} style={{ flex: 1 }}>
        {[[1, "Tell the app your life", "One open question — what’s happening in your life? AI builds a plan that counts down to the date you’ll need it.", "02-onboarding-where"],
          [2, "Rehearse with a local", "Short scenes: watch a local say it, say it back, build the line, handle the curveball.", "22-scene-listen"],
          [3, "Take it with you", "Every rehearsed line becomes a pocket card — reviewed in quick sessions, pinned to your lock screen.", "31-review-prompt"],
          [4, "Speaking room", "A live room with real learners and natives: speak, get a gentle fix, play word games.", "40-live-room"]].map(([n, t, d, img]) => (
          <div key={n} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, minHeight: 0 }}>
            <div style={{ height: "100%", minHeight: 0 }}><div className="dk-phone" style={{ height: 500 }}><img src={`/brand/screens/${img}.webp`} alt={t} /></div></div>
            <div><span className="dk-num">0{n}</span><h3 className="s" style={{ fontSize: 34, lineHeight: 1.05, marginTop: 8 }}>{t}</h3><p style={{ marginTop: 10, fontSize: 21, lineHeight: 1.38, color: "#524d48" }}>{d}</p></div>
          </div>
        ))}
      </Grid>
    </Content>
  )],
  ["proposal", "IA", (p) => (
    <Content sec="proposal" title="Information architecture" lede="The structure follows the learner’s calendar: the situations they’ll face, in the order they’ll face them — fixing ‘no structure’ with a plan that has a date." {...p}>
      <Fig src="/brand/ia-map.webp" fit="contain" bg={PAPER} cap="ia map — onboarding, the main tabs, and surfaces outside the app" style={{ flex: 1 }} />
    </Content>
  )],
  ["proposal", "User flow", (p) => (
    <Content sec="proposal" title="User flow" lede="From first open to ready in real life — every step lands on one of the user scenarios." {...p}>
      <Fig src="/brand/user-flow.webp" fit="contain" bg={PAPER} style={{ flex: 1 }} />
    </Content>
  )],
  ["proposal", "Lesson flow", (p) => (
    <Content sec="proposal" title="Lesson flow" lede="One scene, Memrise today (A) vs. the rebrand (B), plus the language layer." {...p}>
      <Fig src="/brand/lesson-flow.webp" fit="contain" bg={PAPER} style={{ flex: 1 }} />
    </Content>
  )],

  // ---------- 03 Brand identity ----------
  ["identity", "Brand identity", () => <Divider sec="identity" title={<>Brand<br />identity</>} bg={LILAC} fg={PLUM} tail={PLUM} />],
  ["identity", "Logo", (p) => (
    <Content sec="identity" title="Logo" lede="The speech-bubble mark sits over the lowercase m of the wordmark: a letter that becomes a speech bubble. Its tail is the shape carried through the whole brand." {...p}>
      <Grid cols={3} gap={16} style={{ flex: 1 }}>
        <figure className="dk-fig"><div style={{ background: PAPER, display: "grid", placeItems: "center" }}><Mark size={260} /></div><figcaption>mark · on cream</figcaption></figure>
        <figure className="dk-fig"><div style={{ background: PLUM, display: "grid", placeItems: "center" }}><Mark size={260} bottom={TOMATO} /></div><figcaption>mark · on plum</figcaption></figure>
        <Fig src="/brand/logo-construction.webp" fit="contain" bg={PAPER} cap="mark · construction grid" />
      </Grid>
      <Fig src="/brand/logo-origin.webp" fit="contain" bg={PAPER} cap="the m, and the bubble that grows out of it" style={{ height: 250, marginTop: 16 }} />
    </Content>
  )],
  ["identity", "Lockups & app icon", (p) => (
    <Content sec="identity" title="Lockups & app icon" lede="Horizontal is the primary lockup; stacked is for square and narrow spaces. The app icon is the mark alone — yellow over plum on cream." {...p}>
      <Grid cols={3} gap={16} style={{ flex: 1 }}>
        <div style={{ display: "grid", gap: 16, gridTemplateRows: "1fr 1fr" }}>
          <div className="dk-card" style={{ placeItems: "center", justifyContent: "center", alignItems: "center" }}><Lockup size={96} /></div>
          <div className="dk-card" style={{ background: PLUM, justifyContent: "center", alignItems: "center" }}><Lockup size={96} dark /></div>
        </div>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
          <div className="dk-card" style={{ justifyContent: "center", alignItems: "center" }}><Lockup size={96} stacked /></div>
          <div className="dk-card" style={{ background: PLUM, justifyContent: "center", alignItems: "center" }}><Lockup size={96} stacked dark /></div>
        </div>
        <div style={{ display: "grid", gap: 16, gridTemplateRows: "1fr 1fr" }}>
          <div className="dk-card" style={{ background: `linear-gradient(160deg, ${PERI}, ${LILAC})`, justifyContent: "center", alignItems: "center", gap: 12 }}><AppIcon size={150} /><span style={{ color: "#fff", fontSize: 22, fontWeight: 500 }} className="keep">Memrise</span></div>
          <div className="dk-card" style={{ background: "#1d1c1b", flexDirection: "row", justifyContent: "center", alignItems: "flex-end", gap: 26 }}>{[140, 90, 56].map((s) => <AppIcon key={s} size={s} dark />)}</div>
        </div>
      </Grid>
    </Content>
  )],
  ["identity", "Logo clearspace", (p) => (
    <Content sec="identity" title="Logo clearspace" lede="Keep the marked area free of other elements — the unit is the height of the bubble’s top half. Below 24px, use the mark alone." {...p}>
      <Grid cols={2} gap={16} style={{ flex: 1 }}>
        <Fig src="/brand/clearspace-h.webp" fit="contain" bg={PAPER} cap="horizontal · clear space" />
        <Fig src="/brand/clearspace-s.webp" fit="contain" bg={PAPER} cap="stacked · clear space" />
      </Grid>
      <div className="dk-card" style={{ marginTop: 16, flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 64, padding: "28px 36px" }}>
        {[128, 96, 64, 48, 32, 24].map((s) => <div key={s} style={{ display: "grid", justifyItems: "center", gap: 10 }}><Mark size={s} /><span className="n" style={{ fontSize: 20, color: "#8a847c" }}>{s}px</span></div>)}
      </div>
    </Content>
  )],
  ["identity", "Color palette", (p) => (
    <Content sec="identity" title="Color palette" lede="Less colorful, more polished. Plum and cream carry the brand; yellow and tomato do the talking; lilac and periwinkle keep lessons easy to tell apart." {...p}>
      <Grid cols={5} gap={14} style={{ flex: 1 }}>
        {[["Plum", PLUM, "brand, dark backgrounds"], ["Yellow", YELLOW, "accent, highlights"], ["Tomato", TOMATO, "ctas & highlights"], ["Lilac", LILAC, "soft backgrounds, tags"], ["Periwinkle", PERI, "soft backgrounds, info"]].map(([n, h, u]) => {
          const dark = lum(h) < 0.2;
          return (
            <div key={n} className="dk-card" style={{ background: h, color: dark ? CREAM : INK, justifyContent: "space-between" }}>
              <h3 style={{ marginTop: 0 }}>{n}</h3>
              <div style={{ fontSize: 20, lineHeight: 1.5 }}><div className="n" style={{ fontSize: 26 }}>{h}</div><div style={{ opacity: 0.8 }}>{u}</div></div>
            </div>
          );
        })}
      </Grid>
      <Grid cols={5} gap={14} style={{ marginTop: 14, height: 170 }}>
        {[["Ink", INK, "body text"], ["Text", "#524D48", "secondary text"], ["Cream", CREAM, "page background"], ["Khaki", KHAKI, "muted surfaces"], ["Paper", PAPER, "cards, sheets"]].map(([n, h, u]) => {
          const dark = lum(h) < 0.2;
          return <div key={n} className="dk-card" style={{ background: h, color: dark ? CREAM : INK, padding: "22px 28px", justifyContent: "space-between", boxShadow: h === CREAM ? "inset 0 0 0 2px #e3e1d8" : undefined }}><b className="s" style={{ fontSize: 30 }}>{n}</b><span style={{ fontSize: 18 }}><span className="n" style={{ fontSize: 22 }}>{h}</span> · {u}</span></div>;
        })}
      </Grid>
      <div style={{ display: "flex", height: 26, borderRadius: 13, overflow: "hidden", marginTop: 18 }}>
        {[[CREAM, 50], [PLUM, 22], [YELLOW, 12], [LILAC, 6], [PERI, 5], [TOMATO, 5]].map(([c, v]) => <div key={c} style={{ flex: v, background: c, boxShadow: c === CREAM ? "inset 0 0 0 2px #e3e1d8" : undefined }} />)}
      </div>
    </Content>
  )],
  ["identity", "Color in use", (p) => (
    <Content sec="identity" title="Pairings & lesson colors" lede="Approved text and background pairs, with their WCAG contrast — and one color per kind of practice, so learners know what a scene asks before they read a word." {...p}>
      <Grid cols={8} gap={12} style={{ flex: 1 }}>
        {[["#F3F4EF", PLUM, "cream on plum"], [YELLOW, PLUM, "yellow on plum"], [INK, CREAM, "ink on cream"], [PLUM, CREAM, "plum on cream"], [PLUM, YELLOW, "plum on yellow"], [INK, LILAC, "ink on lilac"], [INK, PERI, "ink on periwinkle"], [INK, TOMATO, "ink on tomato"]].map(([f, b, n]) => (
          <div key={n} style={{ display: "flex", flexDirection: "column" }}>
            <div className="s" style={{ flex: 1, borderRadius: 20, background: b, color: f, display: "grid", placeItems: "center", fontSize: 72, boxShadow: b === CREAM ? "inset 0 0 0 2px #e3e1d8" : undefined }}>Aa</div>
            <div style={{ marginTop: 10, fontSize: 17, color: "#6f6a64" }}>{n}<br /><span className="n" style={{ fontSize: 20, color: PLUM }}>{ratio(f, b).toFixed(1)}:1</span></div>
          </div>
        ))}
      </Grid>
      <Grid cols={4} gap={16} style={{ marginTop: 22 }}>
        {[["Listen", PERI, "hear a local say it"], ["Speak", YELLOW, "say it out loud"], ["Read", LILAC, "read the hangul"], ["Write", "#EF6B4D", "trace and write it"]].map(([n, c, d]) => (
          <div key={n} className="dk-card" style={{ padding: "22px 26px", flexDirection: "row", alignItems: "center", gap: 18 }}>
            <span className="dk-pill" style={{ background: c, color: PLUM, letterSpacing: ".08em", textTransform: "uppercase", fontSize: 16, fontWeight: 600 }}>{n}</span><span style={{ fontSize: 22, color: "#524d48" }}>{d}</span>
          </div>
        ))}
      </Grid>
    </Content>
  )],
  ["identity", "Typography", (p) => (
    <Content sec="identity" title="Typography" lede="FAIRE Octave for the brand’s voice, DM Sans for the interface, Noto Sans for every other script — and a warm serif for every number." {...p}>
      <Grid cols={4} gap={16} style={{ flex: 1 }}>
        {[["display", "FAIRE Octave", "More than hello.", "var(--serif)", "headlines, taglines and brand moments. editorial and grown-up — the opposite of a game.", PLUM, CREAM],
          ["ui · english", "DM Sans", "start learning", "var(--dm)", "buttons, body copy and labels. set lowercase at -2% tracking.", PAPER, PLUM],
          ["ui · every other script", "Noto Sans KR", "안녕하세요", "var(--ko)", "same scale as dm sans — covers korean, japanese, arabic and more.", PAPER, PLUM],
          ["numbers", "Columba", "42 days", "var(--columba)", "the countdown, streaks, scores. warmer and steadier than the display figures.", YELLOW, PLUM]].map(([k, f, s, fam, d, bg, fg]) => (
          <div key={f} className="dk-card" style={{ background: bg, color: fg, justifyContent: "space-between" }}>
            <span style={{ fontSize: 20, opacity: 0.7 }}>{k}</span>
            <div>
              <div className="keep" style={{ fontFamily: fam, fontSize: fam === "var(--ko)" ? 66 : 84, whiteSpace: fam === "var(--ko)" ? "nowrap" : undefined, lineHeight: 1, letterSpacing: fam === "var(--dm)" ? "-0.02em" : "-0.03em" }}>{fam === "var(--dm)" ? s : s}</div>
              <div className="keep" style={{ fontFamily: fam, fontSize: 30, marginTop: 18, opacity: 0.8 }}>Aa Bb Cc 123</div>
            </div>
            <div><h3 className="keep" style={{ fontSize: 36 }}>{f}</h3><p style={{ color: fg, opacity: 0.8, fontSize: 21 }}>{d}</p></div>
          </div>
        ))}
      </Grid>
    </Content>
  )],
  ["identity", "Type scale", (p) => (
    <Content sec="identity" title="Type scale & Korean" lede="Every text snaps to one step of Apple’s Dynamic Type table. Hangul runs on Noto Sans KR with roomier leading; romanization sits underneath, then fades as the learner levels up." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 24, flex: 1, minHeight: 0 }}>
        <div className="dk-card" style={{ justifyContent: "space-between", padding: "28px 36px" }}>
          {[[80, "countdown number", "42 days"], [48, "hero titles", "coffee order"], [34, "screen headings", "coffee order"], [24, "card titles", "coffee order"], [17, "quotes", "coffee order"]].map(([s, r, t]) => (
            <div key={s} style={{ display: "grid", gridTemplateColumns: "90px 220px 1fr", alignItems: "baseline", borderBottom: "1px solid #ebe8df", paddingBottom: 8 }}>
              <span className="n" style={{ fontSize: 22, color: "#8a847c" }}>{s}pt</span><span style={{ fontSize: 19, color: "#8a847c" }}>{r}</span>
              <span className={s === 80 ? "n" : "s"} style={{ fontSize: s * 1.1, lineHeight: 1 }}>{t}</span>
            </div>
          ))}
        </div>
        <div className="dk-card" style={{ background: PLUM, color: CREAM, justifyContent: "center", gap: 16 }}>
          <div className="ko" style={{ fontSize: 50, lineHeight: 1.3, whiteSpace: "nowrap" }}>아이스 아메리카노 한 잔 주세요.</div>
          <div style={{ fontSize: 26, opacity: 0.7 }}>a-i-seu a-me-ri-ka-no han jan ju-se-yo</div>
          <div className="s" style={{ fontSize: 34, color: YELLOW, marginTop: 10 }}>“One iced americano, please.”</div>
        </div>
      </div>
    </Content>
  )],
  ["identity", "Brand elements", (p) => (
    <Content sec="identity" title="Brand elements" lede="One shape, a hand-drawn line, real people, and a quiet set of icons. The bubble tail cuts into photos, holds headlines and turns cards into things people say." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr 1fr 1fr", gap: 16, flex: 1, minHeight: 0 }}>
        <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 16 }}>
          <div className="dk-card" style={{ background: PLUM, padding: "40px 0 0", justifyContent: "flex-end", overflow: "hidden" }}><svg viewBox="0 0 420 200" style={{ display: "block", width: "100%" }}><path d={TAIL} fill={YELLOW} /></svg></div>
          <div className="dk-card" style={{ gap: 22, justifyContent: "center" }}>
            {[[YELLOW, "커피 한 잔 주세요."], [LILAC, "포장이요!"], [PLUM, "네, 잠시만요."]].map(([c, t], i) => (
              <div key={t} style={{ alignSelf: i === 2 ? "flex-end" : "flex-start", position: "relative" }}>
                <div className="ko" style={{ background: c, color: i === 2 ? PAPER : PLUM, padding: "12px 22px", borderRadius: 20, fontSize: 24 }}>{t}</div>
                <svg width="28" height="16" viewBox="0 0 28 16" style={{ position: "absolute", top: "100%", [i === 2 ? "right" : "left"]: "33%", transform: i === 2 ? "scaleX(-1)" : undefined }}><path d="M0 0H28C18 0 9 4 0 16Z" fill={c} /></svg>
              </div>
            ))}
          </div>
        </div>
        <Fig src="/brand/poster-02.webp" cap="the tail cutting into a photo" />
        <Fig src="/brand/poster-13.webp" cap="bubbles as graphic shapes" />
        <Fig src="/brand/poster-06.webp" cap="the tail as a frame" />
      </div>
    </Content>
  )],
  ["identity", "Marks, photos & icons", (p) => (
    <Content sec="identity" title="Marks, photography & icons" lede="Hand-drawn marks point at the one word that matters. Photos show real people mid-conversation — never mascots. Icons are 24 × 24 filled glyphs, no strokes; corners are pills, 20 and 30+." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr) 1.3fr", gap: 16, flex: 1, minHeight: 0 }}>
        <Fig src="/brand/poster-04.webp" cap="underline · memorize it." />
        <Fig src="/brand/poster-08.webp" cap="brackets and loops" />
        <Fig src="/brand/poster-03.webp" cap="mid-laugh, close" />
        <Fig src="/brand/poster-07.webp" cap="in the city, in motion" />
        <div style={{ display: "grid", gridTemplateRows: "1fr 1fr 0.8fr", gap: 16 }}>
          {[[PAPER, PLUM], [PLUM, PAPER]].map(([bg, fg], k) => (
            <div key={k} className="dk-card" style={{ background: bg, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, placeItems: "center", padding: 24 }}>
              {["home", "lessons", "cards", "chat", "mic", "play", "send", "lock"].map((n) => <span key={n} style={{ color: fg }}><Icon name={n} size={40} /></span>)}
            </div>
          ))}
          <div className="dk-card" style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 22 }}>
            <div style={{ width: 120, height: 46, borderRadius: 999, background: YELLOW }} /><div style={{ flex: 1, height: 90, borderRadius: 20, background: LILAC }} /><div style={{ flex: 1, height: 90, borderRadius: 30, background: PERI }} />
          </div>
        </div>
      </div>
    </Content>
  )],

  // ---------- 04 Applications ----------
  ["apps", "Applications", () => <Divider sec="apps" title="Applications" bg={INK} fg={PAPER} img="/brand/poster-wall.webp" />],
  ["apps", "Posters", (p) => (
    <Content sec="apps" title="Posters" lede="One real moment and one line. Yellow, plum and cream do most of the work; photos carry the warmth." {...p}>
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateRows: "1fr 1fr", gridAutoFlow: "column", gridTemplateColumns: "repeat(5, auto)", gap: 14, justifyContent: "center" }}>
        {POSTERS.map(([f, c]) => <img key={f} src={`/brand/poster-${f}.webp`} alt={c} style={{ height: "100%", minHeight: 0, aspectRatio: "801 / 1200", objectFit: "cover", borderRadius: 12, display: "block" }} />)}
      </div>
    </Content>
  )],
  ["apps", "Poster wall", () => (
    <div className="dk-slide" style={{ padding: 0, background: INK }}>
      <img src="/brand/poster-wall.webp" alt="poster wall · street mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 96, bottom: 64, background: CREAM, color: PLUM, borderRadius: 30, padding: "22px 32px", fontSize: 24 }}>poster wall · street mockup</div>
    </div>
  )],
  ["apps", "Billboards", (p) => (
    <Content sec="apps" title="Billboards" lede="Wide formats keep the line big and the photo honest. The supporting line lives here." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1.7fr 1fr", gap: 16, flex: 1, minHeight: 0 }}>
        <Fig src="/brand/billboard-10.webp" />
        <Fig src="/brand/billboard-09.webp" />
        <Fig src="/brand/billboard-11.webp" />
        <Fig src="/brand/billboard-12.webp" />
      </div>
    </Content>
  )],
  ["apps", "Hero UI screens", (p) => (
    <Content sec="apps" title="Hero UI screens" lede="Cream backgrounds, plum type, one yellow moment per screen, and the bubble tail wherever a photo meets the page." {...p}>
      <div style={{ display: "flex", gap: 22, flex: 1, minHeight: 0, justifyContent: "space-between" }}>
        {[["10-home", "home · countdown"], ["11-lessons", "lessons · day by day"], ["22-scene-listen", "scene · listen"], ["23-scene-speak", "scene · your turn"], ["12-flashcards", "flash cards · decks"], ["40-live-room", "community · speaking room"]].map(([f, c]) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={c} />)}
      </div>
    </Content>
  )],
  ["apps", "Widgets & lock screen", (p) => (
    <Content sec="apps" title="Widgets & lock screen" lede="The phrase you need next, before you need it: the word of the day, today’s lesson, or the countdown and how ready you are." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, flex: 1, minHeight: 0 }}>
        <Fig src="/brand/widgets.webp" fit="contain" bg={PLUM} cap="widgets · word, lesson, app — small and large" />
        <Phone src="/brand/screens/05-onboarding-widget.webp" cap="lock screen · set up in onboarding" />
      </div>
    </Content>
  )],

  // ---------- 05 Prototype ----------
  ["proto", "Prototype", () => <Divider sec="proto" title="Prototype" bg={PERI} fg={PLUM} tail={PLUM} />],
  ["proto", "Live prototype", (p) => (
    <Content sec="proto" title="Four scenarios, one live app" lede="This phone is running the actual prototype. Tap through it here, or open it full screen." {...p}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 60, flex: 1, minHeight: 0, marginTop: -150 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 14 }}>
          {SCENARIOS.map((s) => (
            <div key={s.n} className="dk-card" style={{ flexDirection: "row", alignItems: "center", gap: 24, padding: "22px 30px" }}>
              <span className="dk-num" style={{ fontSize: 40 }}>{s.n}</span><span className="s" style={{ fontSize: 36 }}>{s.title}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
            {[["live on the web", "next.js on vercel"], ["native shell", "swiftui + wkwebview, on iphone air"], ["real speech", "korean tts + speech recognition"]].map(([t, d]) => (
              <div key={t} style={{ flex: 1, fontSize: 19, color: "#6f6a64" }}><b style={{ color: PLUM, fontWeight: 600 }}>{t}</b><br />{d}</div>
            ))}
          </div>
        </div>
        <Phone src="/home" live cap="live prototype · memrise-prototype.vercel.app" />
      </div>
    </Content>
  )],
  ...SCENARIOS.map((s) => [
    "proto", `Scenario ${s.n}`, (p) => (
      <Content sec="proto" {...p}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 60, flex: 1, minHeight: 0, marginTop: 36 }}>
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span className="dk-eyebrow">scenario <span className="n">{s.n}</span></span>
            <h2 className="dk-title" style={{ marginTop: 10, fontSize: 84 }}>{s.title}</h2>
            <p className="dk-lede" style={{ fontSize: 28 }}>{s.text}</p>
            <div style={{ marginTop: "auto", height: s.shots.length > 6 ? 360 : 440, overflow: "hidden" }}><Strip shots={s.shots} h="100%" /></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Phone src={s.start} live />
            <a href={s.start} target="_blank" rel="noreferrer" style={{ fontSize: 20, textDecoration: "underline", textUnderlineOffset: 5 }}>open full screen ↗</a>
          </div>
        </div>
      </Content>
    ),
  ]),

  // ---------- 06 Wrap-up ----------
  ["wrap", "Back to the mission", (p) => (
    <Content sec="wrap" bg={PLUM} fg={CREAM} {...p}>
      <div className="dk-eyebrow" style={{ color: YELLOW, fontSize: 26, marginTop: 40 }}>wrap up with the mission</div>
      <p className="s" style={{ marginTop: 24, fontSize: 96, lineHeight: 0.98, maxWidth: 1500 }}>Memrise exists for the conversations that come after <span style={{ color: YELLOW }}>hello.</span></p>
      <Grid cols={4} gap={16} style={{ marginTop: "auto" }}>
        {SCENARIOS.map((s) => <Card key={s.n} k={String(s.n).padStart(2, "0")} title={s.title} text={s.why} bg="rgba(254,255,248,.08)" fg={CREAM} style={{ padding: "26px 28px" }} />)}
      </Grid>
    </Content>
  )],
  ["wrap", "AI acknowledgments", (p) => (
    <Content sec="wrap" title="AI acknowledgments" lede="AI tools used in this project, and what for." {...p}>
      <div className="dk-card" style={{ padding: "12px 40px" }}>
        {[["tool", "used for"], ["Claude (Anthropic)", "writing and debugging the prototype code (next.js) and the ios shell (swiftui); building the guidelines and presentation sites; drafting korean lesson phrases and placeholder copy, later reviewed."], ["Image generation / editing", "—"], ["Other", "—"]].map(([t, u], i) => (
          <div key={t} style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: 32, padding: "22px 0", borderTop: i ? "1px solid #ebe8df" : 0, fontSize: i ? 26 : 19, color: i ? PLUM : "#8a847c", lineHeight: 1.4 }}>
            <span className={i ? "s keep" : ""} style={i ? { fontSize: 32 } : undefined}>{t}</span><span style={{ color: i ? "#524d48" : undefined }}>{u}</span>
          </div>
        ))}
      </div>
    </Content>
  )],
  ["wrap", "Thank you", () => (
    <div className="dk-slide" style={{ background: YELLOW, color: PLUM, justifyContent: "space-between" }}>
      <svg className="dk-tail" viewBox="0 0 420 200" style={{ left: "auto", right: 0, width: 1240, bottom: -190 }}><path d={TAIL} fill={PLUM} /></svg>
      <div className="dk-head" style={{ color: PLUM, position: "relative" }}><Lockup size={44} /><span>more than hello.</span></div>
      <h1 className="s" style={{ fontSize: 300, lineHeight: 0.88, letterSpacing: "-0.045em", position: "relative" }}>Thank you!</h1>
      <div style={{ display: "flex", gap: 56, fontSize: 24, position: "relative", color: PLUM }}>
        {[["live prototype", "memrise-prototype.vercel.app", "/home"], ["brand guidelines", "/brand", "/brand"], ["source code", "github.com/jennaCh0i/memrise-prototype", "https://github.com/jennaCh0i/memrise-prototype"]].map(([k, v, h]) => (
          <a key={k} href={h} target="_blank" rel="noreferrer"><span style={{ opacity: 0.65 }}>{k}</span><br /><span className="keep" style={{ textDecoration: "underline", textUnderlineOffset: 5 }}>{v} ↗</span></a>
        ))}
      </div>
    </div>
  )],
];

// ---------------- deck shell ----------------
export default function Presentation() {
  const total = SLIDES.length;
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(0);
  const [grid, setGrid] = useState(false);
  const [ui, setUi] = useState(true);
  const hideT = useRef();
  const touch = useRef(null);

  const go = useCallback((n) => setI((cur) => {
    const next = Math.max(0, Math.min(total - 1, typeof n === "function" ? n(cur) : n));
    if (typeof window !== "undefined") history.replaceState(null, "", `#${next + 1}`);
    return next;
  }), [total]);

  useEffect(() => {
    const fromHash = () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n <= total) setI(n - 1); };
    fromHash();
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", fromHash);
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

  // chrome fades out while presenting; any mouse move brings it back
  useEffect(() => {
    const wake = () => { setUi(true); clearTimeout(hideT.current); hideT.current = setTimeout(() => setUi(false), 2200); };
    wake();
    window.addEventListener("mousemove", wake);
    return () => { window.removeEventListener("mousemove", wake); clearTimeout(hideT.current); };
  }, []);

  const toggleFull = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.(); };
  const [sec, , render] = SLIDES[i];
  const left = typeof window === "undefined" ? 0 : (window.innerWidth - W * scale) / 2;
  const top = typeof window === "undefined" ? 0 : (window.innerHeight - H * scale) / 2;

  return (
    <div className="dk"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go((c) => c + (dx < 0 ? 1 : -1)); touch.current = null; }}>
      <div className="dk-stage" style={{ left, top, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>
        <div key={i} style={{ position: "absolute", inset: 0 }}>{render({ n: i + 1, total })}</div>
      </div>
      {/* preload the next slide's images */}
      <div style={{ display: "none" }}>{i + 1 < total && SLIDES[i + 1][2]({ n: i + 2, total })}</div>

      <div className="dk-bar" style={{ width: `${((i + 1) / total) * 100}%` }} />
      <div className={`dk-ui${ui && !grid ? "" : " hide"}`}>
        <button aria-label="Previous slide" onClick={() => go((c) => c - 1)}><Icon name="back" size={18} /></button>
        <span className="ct">{i + 1} / {total}</span>
        <button aria-label="Next slide" onClick={() => go((c) => c + 1)}><Icon name="next" size={18} /></button>
        <button onClick={() => setGrid(true)}>slides</button>
        <button onClick={toggleFull}>full screen</button>
        <a href="/brand">guidelines ↗</a>
      </div>

      {grid && (
        <div className="dk-grid" onClick={() => setGrid(false)}>
          <div className="dk-grid-head"><span className="s">Memrise · presentation</span><span>{SECTIONS[sec].name} · press g or esc to close</span></div>
          <div className="dk-grid-list">
            {SLIDES.map(([s, label], k) => {
              const c = SECTIONS[s].dot;
              const dark = lum(c) < 0.2;
              return (
                <button key={k} className={k === i ? "on" : ""} style={{ background: c, color: dark ? CREAM : PLUM }} onClick={(e) => { e.stopPropagation(); go(k); setGrid(false); }}>
                  <span className="n" style={{ fontSize: 16, opacity: 0.75 }}>{String(k + 1).padStart(2, "0")} · <span style={{ fontFamily: "var(--dm)" }}>{SECTIONS[s].name.toLowerCase()}</span></span>
                  <span className="s">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
