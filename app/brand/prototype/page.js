"use client";
import { useState } from "react";
import { Page, Sec, Phone } from "../kit";

const SCENARIOS = [
  { id: "scenario-1", n: 1, title: "Onboarding", start: "/onboarding?step=0",
    text: "Instead of picking a level from a dropdown, learners tell Memrise what’s happening in their life. It picks the situations that matter and builds a plan that counts down to the day they need them.",
    shots: [["01-onboarding-welcome", "Welcome"], ["02-onboarding-where", "Where it takes you"], ["03-onboarding-trip", "Your trip"], ["04-onboarding-plan", "Your plan"], ["10-home", "Home · 42 days"]] },
  { id: "scenario-2", n: 2, title: "Lessons", start: "/lesson/coffee-order/make-it-yours",
    text: "Every lesson is a real situation, cut into short scenes. Make the scene yours, watch a local say it, say it back, build the line word by word, hear it slowly, and handle the curveball (“드시고 가세요?”).",
    shots: [["20-make-it-yours", "Make it yours"], ["21-lesson-detail", "5 scenes"], ["22-scene-listen", "Listen"], ["23-scene-speak", "Speak"], ["24-scene-build", "Build the line"], ["25-scene-slowly", "Hear it slowly"], ["26-scene-curveball", "Curveball"], ["27-scene-done", "Scene done"]] },
  { id: "scenario-3", n: 3, title: "Flash cards", start: "/flashcards",
    text: "Every line you rehearse becomes a card. See the English, say it in Korean, reveal, and write the hard ones by hand. The phrase you need tomorrow goes on your lock screen.",
    shots: [["12-flashcards", "Decks"], ["30-deck", "Coffee order deck"], ["31-review-prompt", "In Korean?"], ["32-review-reveal", "Reveal"], ["33-review-write", "Write it"], ["34-review-done", "12 cards, done."]] },
  { id: "scenario-4", n: 4, title: "Community", start: "/community/live",
    text: "People need people. A live room with a prompt, a timer and a turn order: speak (or type), see your words as a transcript with a gentle fix, and play quick word games with other learners.",
    shots: [["13-community", "Community"], ["40-live-room", "Live room"], ["41-question", "Ask a native"], ["14-play", "Play"], ["42-relay", "Word relay"]] },
];

export default function Prototype() {
  const [src, setSrc] = useState("/home");
  const play = (url) => { setSrc(url); document.getElementById("try-it")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <Page title="The app">
      <section id="try-it" className="bg-sec">
        <div className="bg-grid g2 bg-tryrow" style={{ alignItems: "start", gap: 24, padding: "76px 0" }}>
          <div className="bg-live bg-try" style={{ justifySelf: "center" }}><Phone key={src} src={src} live cap="Live app · tap through it" /></div>
          <div>
            <h2 className="bg-h2" style={{ marginBottom: 16 }}>Try it</h2>
            <p className="bg-p">The brand at work in the product. This phone is running the live app: tap through it right here, or jump straight to a part of it.</p>
            <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
              {SCENARIOS.map((s) => (
                <button key={s.id} className="bg-btn light" style={{ justifyContent: "space-between", height: 52, ...(src === s.start ? { background: "var(--plum)", color: "var(--paper)" } : {}) }} onClick={() => play(s.start)}>
                  <span>{s.title}</span><span>▶</span>
                </button>
              ))}
              <a className="bg-btn" href="/home" target="_blank" rel="noreferrer" style={{ justifyContent: "center", height: 52 }}>Open full screen ↗</a>
            </div>
          </div>
        </div>
      </section>

      {SCENARIOS.map((s) => (
        <section key={s.id} id={s.id} className="bg-sec">
          <div className="bg-sec-head">
            <div><h2 className="bg-h2">{s.title}</h2></div>
            <div><p className="bg-p">{s.text}</p><button className="bg-btn" style={{ marginTop: 18 }} onClick={() => play(s.start)}>Open it in the app ▶</button></div>
          </div>
          <div className="bg-strip" style={{ margin: "-20px 0 0", paddingBottom: 76 }}>
            {s.shots.map(([f, c], i) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={`${i + 1} · ${c}`} />)}
          </div>
        </section>
      ))}

    </Page>
  );
}
