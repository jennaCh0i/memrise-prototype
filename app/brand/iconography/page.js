"use client";
import { Page, Sec, Tile } from "../kit";
import Icon from "@/components/Icons";

const ICONS = ["home", "lessons", "cards", "chat", "mic", "play", "plus", "check", "send", "lock", "back", "next"];
const PRINCIPLES = [["mic", "Filled glyphs, never outlines."], ["cards", "Soft corners, drawn on a 24 × 24 grid."], ["chat", "One color at a time: plum on light, cream on dark."]];

export default function Iconography() {
  return (
    <Page title="Iconography" lede="Icons help people find their way without reading twice. Ours are a quiet set of filled glyphs with soft corners, with no strokes anywhere in the UI, so they sit calmly beside the bubble.">
      <Sec id="icons" title="Icons" intro="The set the app runs on: tabs, practice actions and navigation. Plum on light, cream on dark.">
        <div className="bg-grid g2">
          {[["#ececec", "var(--plum)", "On light"], ["var(--plum)", "var(--paper)", "On plum"]].map(([bg, fg, l], k) => (
            <Tile key={k} big cap={l} bg={bg} dark={k === 1} inStyle={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "36px 44px", alignContent: "center" }}>
              {ICONS.map((n) => <span key={n} style={{ color: fg }} title={n}><Icon name={n} size={32} /></span>)}
            </Tile>
          ))}
        </div>
      </Sec>

      <Sec id="principles" title="Principles" intro="A few qualities run through the whole set. New icons should follow them so they sit comfortably next to the rest.">
        <div className="bg-grid g3">
          {PRINCIPLES.map(([n, t]) => (
            <figure key={n} className="bg-fig">
              <Tile><span style={{ color: "var(--plum)" }}><Icon name={n} size={56} /></span></Tile>
              <p style={{ fontSize: 14, lineHeight: "19.6px", color: "var(--ink)", marginTop: 10 }}>{t}</p>
            </figure>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
