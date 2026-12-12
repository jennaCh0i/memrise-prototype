"use client";
import { useState } from "react";
import { Page, Sec, Phone } from "../kit";

const SCENARIOS = [
  { id: "scenario-1", n: 1, title: "Tell the app your life", start: "/onboarding?step=0",
    text: "Hana is moving to Seoul for a semester. Instead of picking a level from a dropdown, she writes what’s happening in her life. Memrise reads it, picks the situations that matter, and builds a plan that counts down to her flight.",
    shots: [["01-onboarding-welcome", "Welcome"], ["02-onboarding-where", "Where it takes you"], ["03-onboarding-trip", "Your trip"], ["04-onboarding-plan", "Your plan"], ["10-home", "Home · 42 days"]] },
  { id: "scenario-2", n: 2, title: "Rehearse with a local", start: "/lesson/coffee-order/make-it-yours",
    text: "Day 13: coffee order. She makes the scene hers (her usual drink, who she’s with), watches the barista, says the line back, builds it word by word, hears 보·포·뽀 slowly, and handles the curveball — “드시고 가세요?”",
    shots: [["20-make-it-yours", "Make it yours"], ["21-lesson-detail", "5 scenes"], ["22-scene-listen", "Listen"], ["23-scene-speak", "Speak"], ["24-scene-build", "Build the line"], ["25-scene-slowly", "Hear it slowly"], ["26-scene-curveball", "Curveball"], ["27-scene-done", "Scene done"]] },
  { id: "scenario-3", n: 3, title: "Pocket cards", start: "/flashcards",
    text: "Every line she rehearsed becomes a card. Twelve are due today: see the English, say the Korean, reveal, and write the hard ones by hand. The phrase she needs tomorrow goes on her lock screen.",
    shots: [["12-flashcards", "Decks"], ["30-deck", "Coffee order deck"], ["31-review-prompt", "In Korean?"], ["32-review-reveal", "Reveal"], ["33-review-write", "Write it"], ["34-review-done", "12 cards, done."]] },
  { id: "scenario-4", n: 4, title: "Speaking room", start: "/community/live",
    text: "People need people. A live room with a prompt, a timer and a turn order: she speaks (or types), sees her words as a transcript with a gentle fix, and plays quick word games with other learners.",
    shots: [["13-community", "Community"], ["40-live-room", "Live room"], ["41-question", "Ask a native"], ["14-play", "Play"], ["42-relay", "Word relay"]] },
];

export default function Prototype() {
  const [src, setSrc] = useState("/home");
  const play = (url) => { setSrc(url); document.getElementById("try-it")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <Page title="Prototype">
      <section id="try-it" className="bg-sec">
        <div className="bg-grid g2 bg-tryrow" style={{ alignItems: "start", gap: 24, padding: "76px 0" }}>
          <div className="bg-live bg-try" style={{ justifySelf: "center" }}><Phone key={src} src={src} live cap="Live prototype · tap through it" /></div>
          <div>
            <h2 className="bg-h2" style={{ marginBottom: 16 }}>Try it</h2>
            <p className="bg-p">Four scenarios, one live app. This phone is running the actual prototype: tap through it right here, or pick a scenario to jump straight to its first screen.</p>
            <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
              {SCENARIOS.map((s) => (
                <button key={s.id} className="bg-btn light" style={{ justifyContent: "space-between", height: 52, ...(src === s.start ? { background: "var(--plum)", color: "var(--paper)" } : {}) }} onClick={() => play(s.start)}>
                  <span>{`${s.n} · ${s.title}`}</span><span>▶</span>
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
            <div><span className="bg-eyebrow">{`Scenario ${s.n}`}</span><h2 className="bg-h2" style={{ marginTop: 4 }}>{s.title}</h2></div>
            <div><p className="bg-p">{s.text}</p><button className="bg-btn" style={{ marginTop: 18 }} onClick={() => play(s.start)}>Play this scenario ▶</button></div>
          </div>
          <div className="bg-strip" style={{ margin: "-20px 0 0", paddingBottom: 76 }}>
            {s.shots.map(([f, c], i) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={`${i + 1} · ${c}`} />)}
          </div>
        </section>
      ))}

      <section id="iphone" className="bg-sec">
        <div className="bg-sec-head" style={{ paddingBottom: 0 }}><h2 className="bg-h2">On iPhone</h2><p className="bg-p">The same app runs as a native iPhone app: a small SwiftUI shell built in Xcode wraps the live prototype, so it opens full screen with its own icon and picks up every design update without a rebuild. It can also be added to the home screen from Safari.</p></div>
        <div className="bg-grid g3" style={{ margin: "56px 0 76px" }}>
          <div className="bg-card"><span className="bg-num">01</span><h4>Live on the web</h4><p>memrise-prototype.vercel.app — Next.js, deployed on Vercel.</p></div>
          <div className="bg-card"><span className="bg-num">02</span><h4>Native shell</h4><p>SwiftUI + WKWebView, built and signed in Xcode, installed on iPhone Air.</p></div>
          <div className="bg-card"><span className="bg-num">03</span><h4>Real speech</h4><p>Korean text-to-speech and the phone’s speech recognition in every scene.</p></div>
        </div>
      </section>
    </Page>
  );
}
