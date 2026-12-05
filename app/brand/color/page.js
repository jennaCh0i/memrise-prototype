"use client";
import { useState } from "react";
import { Page, Sec, Copy, Note } from "../kit";

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return `${n >> 16}, ${(n >> 8) & 255}, ${n & 255}`; };
const lum = (h) => { const n = parseInt(h.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const GROUPS = [
  ["Primary", "Brand and accent colors.", [["Plum", "#430B27", "Brand, dark backgrounds"], ["Yellow", "#FFCF00", "Accent, highlights"], ["Tomato", "#EC4E32", "Accent, CTAs & highlights"]]],
  ["Secondary", "Soft supporting colors — also used to color-code lesson types.", [["Lilac", "#E1B3E3", "Soft backgrounds, tags"], ["Periwinkle", "#B1C2FA", "Soft backgrounds, info"]]],
  ["Neutrals", "Text and surfaces.", [["Ink", "#222121", "Body text, text on light"], ["Text", "#524D48", "Secondary text"], ["Cream", "#F3F4EF", "Page background, text on dark"], ["Khaki", "#E1DED1", "Muted surfaces"], ["Paper", "#FEFFF8", "Cards, sheets"]]],
];
const PROPORTION = [["Cream & paper", "#F3F4EF", 50], ["Plum", "#430B27", 22], ["Yellow", "#FFCF00", 12], ["Lilac", "#E1B3E3", 6], ["Periwinkle", "#B1C2FA", 5], ["Tomato", "#EC4E32", 5]];
const PAIRS = [["#F3F4EF", "#430B27", "Cream on Plum"], ["#FFCF00", "#430B27", "Yellow on Plum"], ["#222121", "#F3F4EF", "Ink on Cream"], ["#430B27", "#F3F4EF", "Plum on Cream"], ["#430B27", "#FFCF00", "Plum on Yellow"], ["#222121", "#E1B3E3", "Ink on Lilac"], ["#222121", "#B1C2FA", "Ink on Periwinkle"], ["#222121", "#EC4E32", "Ink on Tomato"]];
const MISUSE = [["#FFCF00", "#F3F4EF", "Yellow on Cream"], ["#EC4E32", "#430B27", "Tomato on Plum"], ["#B1C2FA", "#FEFFF8", "Periwinkle on Paper"], ["#E1B3E3", "#FFCF00", "Lilac on Yellow"]];
const LESSONS = [["Listen", "#B1C2FA", "Hear a local say it"], ["Speak", "#FFCF00", "Say it out loud"], ["Read", "#E1B3E3", "Read the Hangul"], ["Write", "#EF6B4D", "Trace and write it"]];

const ink = (bg) => (lum(bg) > 0.4 ? "#430B27" : "#FEFFF8");

export default function Color() {
  const [mode, setMode] = useState("HEX");
  return (
    <Page title="Color" lede="Less colorful, more polished. Plum and cream carry the brand; yellow and tomato do the talking; lilac and periwinkle keep lessons easy to tell apart.">
      <Sec id="palette" title="Palette" intro="Three families. Plum and the warm accents carry the brand; lilac and periwinkle soften it and color-code lessons; the neutrals hold the text. Cream is the page, plum is the ink.">
        <div style={{ display: "flex", justifyContent: "flex-end" }}><div className="bg-seg">{["HEX", "RGB"].map((m) => <button key={m} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{m}</button>)}</div></div>
        {GROUPS.map(([g, d, list]) => (
          <div key={g}>
            <h3 className="bg-h3">{g} <span style={{ fontFamily: "var(--dm)", fontSize: 13, fontWeight: 400, color: "#5c5c5c", letterSpacing: 0 }}>· {d}</span></h3>
            <div className={`bg-grid ${list.length > 3 ? "g5" : "g3"} keep2`}>
              {list.map(([n, h, u]) => (
                <div key={n} className="bg-sw">
                  <div className="bg-sw-chip" style={{ background: h, color: ink(h), boxShadow: h === "#FEFFF8" || h === "#F3F4EF" ? "inset 0 0 0 1px #e3e3e3" : undefined }}>
                    <b>{n}</b>
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, opacity: .8 }}>{mode === "HEX" ? h : `rgb(${rgb(h)})`}<Copy text={mode === "HEX" ? h : `rgb(${rgb(h)})`} /></span>
                  </div>
                  <div className="bg-sw-meta"><span>{u}</span></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Sec>

      <Sec id="proportion" title="Proportion" intro="Cream does most of the work. Plum anchors; yellow is the one loud note per screen.">
        <div style={{ display: "flex", height: 160, borderRadius: 4, overflow: "hidden", marginTop: 24, boxShadow: "inset 0 0 0 1px #e8e5de" }}>
          {PROPORTION.map(([n, h, p]) => (
            <div key={n} style={{ flex: p, background: h, color: ink(h), padding: 12, display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 12, minWidth: 0 }}>
              <b style={{ fontFamily: "var(--columba)", fontWeight: 400, fontSize: 22 }}>{p}%</b><span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n}</span>
            </div>
          ))}
        </div>
        <Note>These percentages are a starting point I estimated from the app and posters — adjust them to how you want the brand to feel.</Note>
      </Sec>

      <Sec id="pairings" title="Pairings" intro="Approved text and background combinations, with their WCAG contrast ratio.">
        <div className="bg-grid g4 keep2">
          {PAIRS.map(([fg, bg, n]) => {
            const r = ratio(fg, bg);
            return (
              <div key={n} className="bg-sw">
                <div className="bg-sw-chip" style={{ background: bg, color: fg, minHeight: 150, fontFamily: "var(--serif)", fontSize: 44, lineHeight: 1, alignItems: "center", justifyContent: "center" }}>Aa</div>
                <div className="bg-sw-meta"><div className="r"><span style={{ color: "#4a4640" }}>{n}</span><span>{`${r.toFixed(1)}:1 ${r >= 7 ? "AAA" : r >= 4.5 ? "AA" : "AA large"}`}</span></div></div>
              </div>
            );
          })}
        </div>
      </Sec>

      <Sec id="lesson-colors" title="Lesson colors" intro="Each kind of practice has its own color, so learners know what a scene asks of them before they read a word.">
        <div className="bg-grid g4 keep2">
          {LESSONS.map(([n, h, d]) => (
            <div key={n} className="bg-card" style={{ background: "#f3f2ec" }}>
              <span style={{ display: "inline-flex", alignSelf: "flex-start", height: 26, padding: "0 12px", borderRadius: 15, background: h, alignItems: "center", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", color: "#430B27" }}>{n.toUpperCase()}</span>
              <h4>{n}</h4><p>{d}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="misuse" title="Misuse" intro="Pairs to avoid — not enough contrast to read comfortably.">
        <div className="bg-grid g4 keep2">
          {MISUSE.map(([fg, bg, n]) => (
            <div key={n} className="bg-sw">
              <div className="bg-sw-chip" style={{ background: bg, color: fg, minHeight: 150, fontFamily: "var(--serif)", fontSize: 44, lineHeight: 1, alignItems: "center", justifyContent: "center", boxShadow: "inset 0 0 0 1px #e8e5de" }}>Aa</div>
              <div className="bg-sw-meta"><div className="r"><span style={{ color: "#4a4640" }}>✕ {n}</span><span>{`${ratio(fg, bg).toFixed(1)}:1`}</span></div></div>
            </div>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
