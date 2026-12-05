"use client";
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

export default function Typography() {
  return (
    <Page title="Typography" lede="FAIRE Octave for the brand’s voice, DM Sans for the English interface, Noto Sans for every other script. Sizes follow Apple’s iOS text styles.">
      <Sec id="typefaces" title="Typefaces">
        <div className="bg-grid g3">
          {FACES.map(([n, f, role, d, s, fg, bg]) => (
            <div key={n} className="bg-card" style={{ background: bg, display: "grid", gap: 12, minHeight: 360, alignContent: "space-between" }}>
              <div>
                <span className="bg-eyebrow" style={{ color: fg, opacity: .7 }}>{role}</span>
                <div style={{ fontFamily: f, fontSize: 30, color: fg, marginTop: 6 }}>{n}</div>
              </div>
              <div style={{ fontFamily: f, fontSize: 64, lineHeight: 1, color: fg, letterSpacing: "-0.02em" }}>{s}</div>
              <div>
                <div style={{ fontFamily: f, fontSize: 18, color: fg, opacity: .8, wordBreak: "break-all" }}>Aa Bb Cc 123 · 가나다</div>
                <p style={{ color: fg, opacity: .85, marginTop: 10 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="scale" title="Type scale" intro="Every text in the app snaps to one of these steps. Sizes and line heights come from Apple’s Dynamic Type table; tracking from SF Pro (DM Sans) and New York (FAIRE Octave).">
        {["serif", "dm"].map((font) => (
          <div key={font} className="bg-scroll-x">
            <h3 className="bg-h3">{font === "serif" ? "FAIRE Octave" : "DM Sans"}</h3>
            <table className="bg-table">
              <thead><tr><th style={{ width: 90 }}>Size</th><th style={{ width: 110 }}>Line height</th><th style={{ width: 110 }}>Tracking</th><th style={{ width: 170 }}>Role</th><th>Example</th></tr></thead>
              <tbody>
                {ROLES[font].map(([size, role]) => {
                  const t = TYPE[font][size];
                  return (
                    <tr key={size}>
                      <td>{size}pt</td><td>{t.lh}</td><td>{t.ls}em</td><td>{role}</td>
                      <td style={{ fontFamily: font === "serif" ? "var(--serif)" : "var(--dm)", fontSize: Math.min(size, 56), lineHeight: `${Math.min(t.lh, 60)}px`, letterSpacing: `${t.ls}em`, color: "#222121", whiteSpace: "nowrap" }}>{size === 80 ? "42 days" : SAMPLE[font]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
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
