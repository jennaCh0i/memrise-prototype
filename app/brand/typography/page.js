"use client";
import { useState } from "react";
import { Page, Sec, Note } from "../kit";
import { TYPE } from "@/lib/type";

const FACES = [
  ["FAIRE Octave", "var(--serif)", "Display", "Headlines, taglines and brand moments. Editorial and grown-up — the opposite of a game.", "More than hello.", "var(--plum)", "#f3f2ec"],
  ["DM Sans", "var(--dm)", "UI · English", "Buttons, body copy and labels in the app. Quiet, round and very readable at small sizes.", "Start learning", "var(--paper)", "var(--plum)"],
  ["Noto Sans KR", "var(--ko)", "UI · every other script", "Same scale as DM Sans — covers Korean, Japanese, Arabic and more.", "안녕하세요", "var(--plum)", "var(--yellow)"],
];
const ROLES = {
  serif: [[80, "Countdown number"], [48, "Hero titles"], [40, "Tab titles"], [34, "Screen headings"], [28, "Title 1"], [24, "Card titles"], [20, "Title 3"], [17, "Quotes, italics"]],
  dm: [[22, "Title 2"], [17, "Body / headline"], [15, "Rows, buttons"], [13, "Footnote"], [12, "Eyebrows"], [11, "Tags"]],
};
const SAMPLE = { serif: "coffee order", dm: "Practice with native speakers" };

const FACES2 = [
  ["Primary", "FAIRE Octave", "var(--serif)", "Display serif", [["Regular", 400]], "Headlines, taglines and brand moments."],
  ["Secondary", "DM Sans", "var(--dm)", "Geometric sans", [["Regular", 400], ["Medium", 500], ["SemiBold", 600]], "Buttons, body copy and labels in the app."],
  ["Other scripts", "Noto Sans KR", "var(--ko)", "Sans · Hangul and more", [["Regular", 400], ["Medium", 500], ["Bold", 700]], "Korean, Japanese, Arabic and every other script."],
];

const MAIN = [["Display", "serif", 48, "Say the real thing"], ["Heading", "serif", 34, "A headline that leads the screen"], ["Subheading", "dm", 22, "A subheading sets up what follows"], ["Body", "dm", 17, "Body text is for reading. Keep it at a comfortable size with generous spacing, and let the headings above it do the talking."], ["Caption", "dm", 12, "Eyebrows, labels and small print"]];
function Row({ label, font, size, text }) {
  const t = TYPE[font][size];
  const fam = font === "serif" ? "var(--serif)" : "var(--dm)";
  return (
    <div>
      <div><b>{label}</b><span>{font === "serif" ? "FAIRE Octave · Regular" : "DM Sans · Regular"}</span><span>{`${size}pt  ↕ ${t.lh}  ↔ ${t.ls}em`}</span></div>
      <div style={{ fontFamily: fam, fontSize: Math.min(size, 64), lineHeight: `${Math.min(t.lh, 68)}px`, letterSpacing: `${t.ls}em`, color: "var(--ink)", maxWidth: font === "dm" && size < 20 ? 640 : undefined }}>{text}</div>
    </div>
  );
}
function Hierarchy() {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className="bg-hier">
        {MAIN.map(([l, f, s, t]) => <Row key={l} label={l} font={f} size={s} text={t} />)}
        {all && ["serif", "dm"].flatMap((font) => ROLES[font].map(([size, role]) => <Row key={font + size} label={role} font={font} size={size} text={size === 80 ? "42 days" : SAMPLE[font]} />))}
      </div>
      <button className="bg-btn light" style={{ marginTop: 20 }} onClick={() => setAll(!all)}>{all ? "Show the five main steps" : "Show all 14 steps in the app"}</button>
    </>
  );
}

function TryIt() {
  const [f, setF] = useState(0);
  const [size, setSize] = useState(96);
  const fam = ["var(--serif)", "var(--dm)", "var(--ko)"][f];
  return (
    <div className="bg-try">
      <div className="bg-try-bar">
        <div className="bg-seg" style={{ background: "#e0e0e0" }}>{["Primary", "Secondary", "Korean"].map((l, i) => <button key={l} className={f === i ? "on" : ""} onClick={() => setF(i)}>{l}</button>)}</div>
        <label style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, height: 30, padding: "0 12px", borderRadius: 999, background: "#e0e0e0", fontSize: 12, color: "var(--ink2)" }}>
          Size<input type="range" min="16" max="160" value={size} onChange={(e) => setSize(+e.target.value)} aria-label="Size" />
        </label>
        <span style={{ fontSize: 12, color: "var(--ink2)", width: 32, textAlign: "right" }}>{size}</span>
      </div>
      <div className="bg-try-text" contentEditable suppressContentEditableWarning style={{ fontFamily: fam, fontSize: size, lineHeight: 1.02, letterSpacing: f === 0 ? "-0.03em" : "-0.02em" }}>
        {f === 2 ? "아이스 아메리카노 한 잔 주세요." : "More than hello. Say it like you mean it."}
      </div>
    </div>
  );
}

export default function Typography() {
  return (
    <Page title="Typography">
      <Sec id="typeface" title="Typeface"
        intro="Three typefaces, each with one job. FAIRE Octave for the brand’s voice: headlines, taglines, anything that should feel editorial and grown-up. DM Sans for the English interface. Noto Sans for every other script. Numbers get Faustina. The test: does it read like a good magazine, not a game?">
        <div className="bg-grid">
          {FACES2.map(([role, name, fam, cls, weights, use]) => (
            <div key={name} className="bg-face">
              <div className="bg-face-l">
                <small>{role}</small>
                <div className="bg-face-name" style={{ fontFamily: fam }}>{name}</div>
                <div className="bg-face-abc" style={{ fontFamily: fam }}>{fam === "var(--ko)" ? <>가나다라마바사아자차카타파하<br />안녕하세요 · こんにちは<br />0123456789</> : <>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</>}</div>
                <div className="bg-face-meta" style={{ marginTop: 32 }}><span>Classification</span><b>{cls}</b><span style={{ marginTop: 8 }}>Use</span><b>{use}</b></div>
              </div>
              <div className="bg-face-r">
                {weights.map(([w, n]) => <div key={w}><small>{w}</small><i style={{ fontFamily: fam, fontWeight: n }}>{fam === "var(--ko)" ? "가" : "a"}</i></div>)}
              </div>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="try-it" title="Try it" intro="Set anything in the brand’s typefaces. Change the size to see how each behaves at every scale. Click the line to type your own.">
        <TryIt />
      </Sec>

      <Sec id="hierarchy" title="Hierarchy"
        intro="Every text in the app snaps to one of these steps. Sizes and line heights come from Apple’s Dynamic Type table; tracking from SF Pro (DM Sans) and New York (FAIRE Octave). Use these steps and nothing in between.">
        <Hierarchy />
      </Sec>
      <Sec id="korean" title="Korean & other scripts" intro="Hangul runs on Noto Sans KR at the same sizes as DM Sans, with roomier leading so the blocks don’t crowd. Romanization sits underneath in DM Sans, then fades as the learner levels up.">
        <div className="bg-tile pad" style={{ marginTop: 24, display: "grid", gap: 6 }}>
          <div style={{ fontFamily: "var(--ko)", fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 1.25, color: "var(--plum)", fontWeight: 500 }}>아이스 아메리카노 한 잔 주세요.</div>
          <div style={{ fontSize: 17, color: "#838383" }}>a-i-seu a-me-ri-ka-no han jan ju-se-yo</div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#4a4640", fontStyle: "italic" }}>“One iced americano, please.”</div>
        </div>
        <div className="bg-grid g3">
          {[["안녕하세요", "Korean"], ["こんにちは", "Japanese"], ["مرحبا", "Arabic"]].map(([s, l]) => (
            <div key={l} className="bg-card" style={{ textAlign: "center" }}><div style={{ fontFamily: "var(--ko)", fontSize: 40, color: "var(--plum)" }}>{s}</div><p>{l} · Noto Sans</p></div>
          ))}
        </div>
      </Sec>

      <Sec id="numbers" title="Numbers" intro="Every number is set in Faustina — the countdown, streaks, scores. It’s a little warmer and steadier than FAIRE Octave’s figures at big sizes.">
        <div className="bg-tile pad" style={{ marginTop: 24, background: "var(--yellow)", display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--columba)", fontSize: "clamp(96px, 14vw, 180px)", lineHeight: .9, color: "#2a2a28" }}>42</span>
          <span style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4vw, 52px)", color: "#2a2a28" }}>days to Seoul</span>
        </div>
        <Note>Numbers switched from Columba Text to Faustina in the prototype; the Figma type sheet still lists Columba. Update one so they match.</Note>
      </Sec>
    </Page>
  );
}
