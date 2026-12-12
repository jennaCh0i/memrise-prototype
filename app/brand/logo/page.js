"use client";
import { Page, Sec, Mark, Lockup, Tile } from "../kit";

const MISUSE = [
  ["Don’t recolor the mark", { filter: "hue-rotate(140deg)" }],
  ["Don’t stretch or squash it", { transform: "scaleX(1.45)" }],
  ["Don’t rotate it", { transform: "rotate(-18deg)" }],
  ["Don’t add effects", { filter: "drop-shadow(6px 8px 0 #222)" }],
];
// Clearspace diagrams, drawn live (no raster): grey mark, banded clear zone, grey corner squares.
const GREY = { top: "#d6d6d6", bottom: "#2f2f2f" };
function ClearBox({ size, u = Math.round(size * 0.18) }) {
  const sq = { position: "absolute", width: u, height: u, background: "#dcdcdc" };
  return (
    <div style={{ position: "relative", width: size + 2 * u, height: size + 2 * u, flex: "none", background: "rgba(255,255,255,.55)", boxShadow: "inset 0 0 0 1px #dedede" }}>
      <div style={{ position: "absolute", inset: u, boxShadow: "0 0 0 1px #e2e2e2" }} />
      <span style={{ ...sq, left: 0, top: 0 }} /><span style={{ ...sq, right: 0, top: 0 }} /><span style={{ ...sq, left: 0, bottom: 0 }} /><span style={{ ...sq, right: 0, bottom: 0 }} />
      <Mark size={size} {...GREY} style={{ position: "absolute", left: u, top: u }} />
    </div>
  );
}
const word = (fs, extra) => <span style={{ fontFamily: "var(--serif)", fontSize: fs, lineHeight: 1, color: "#2f2f2f", letterSpacing: "-0.01em", ...extra }}>memrise</span>;
const cream = { background: "transparent", borderRadius: 4, width: "100%", height: "100%", display: "grid", placeItems: "center", padding: 24 };
function ClearH() {
  return <div style={cream}><div style={{ display: "flex", alignItems: "center" }}><ClearBox size={96} />{word(84, { marginTop: -8 })}</div></div>;
}
function ClearS() {
  return <div style={cream}><div style={{ display: "grid", justifyItems: "center" }}><ClearBox size={120} />{word(64, { marginTop: -12 })}</div></div>;
}
function Construction() {
  return <div style={cream}><ClearBox size={150} u={28} /></div>;
}
function Origin() {
  return (
    <div style={cream}>
      <div style={{ position: "relative", height: 240, width: 260 }}>
        <span style={{ position: "absolute", left: 0, bottom: -40, fontFamily: "var(--serif)", fontSize: 330, lineHeight: 1, color: "#dcdcdc" }}>m</span>
        <Mark size={128} {...GREY} style={{ position: "absolute", left: 6, top: 0, opacity: .82 }} />
      </div>
    </div>
  );
}
const COLORS = [["On Cream", "#F3F4EF", false], ["On Khaki", "#E1DED1", false], ["On Plum", "#430B27", true], ["On Ink", "#222121", true]];

export default function Logo() {
  return (
    <Page title="Logo">
      <Sec id="construction" title="Construction"
        intro="The mark is a speech bubble: yellow over plum, with the bubble’s tail cut into the bottom half. It grew out of the lowercase m of the wordmark, a letter that becomes something said. Use the files provided; never redraw either part.">
        <div className="bg-grid g2">
          <Tile big className="span-all" cap="Brand mark"><Mark size={220} /></Tile>
          <Tile cap="Construction grid" inStyle={{ placeItems: "stretch" }}><Construction /></Tile>
          <Tile cap="Origin: the m, and the bubble that grows out of it" inStyle={{ placeItems: "stretch" }}><Origin /></Tile>
        </div>
      </Sec>

      <Sec id="logos" title="Logos"
        intro="The horizontal lockup pairs the mark with the FAIRE Octave wordmark: use it first, wherever there is room. The stacked lockup is for square and narrow spaces, like the splash and social. The mark stands on its own where the name is already clear, like the app icon.">
        <div className="bg-grid g2">
          <Tile big className="span-all" cap="Primary logo"><Lockup size={120} /></Tile>
          <Tile cap="Stacked logo"><Lockup size={110} stacked /></Tile>
          <Tile cap="Brand mark"><Mark size={120} /></Tile>
        </div>
      </Sec>

      <Sec id="clearspace" title="Clearspace"
        intro="Give the logo room to breathe. Keep the marked area around each lockup free of type, photos and other marks. The unit is the height of the bubble’s top half.">
        <div className="bg-grid g2">
          <Tile big cap="Primary logo" inStyle={{ placeItems: "stretch" }}><ClearH /></Tile>
          <Tile big cap="Stacked logo" inStyle={{ placeItems: "stretch" }}><ClearS /></Tile>
        </div>
      </Sec>

      <Sec id="scale" title="Scale" intro="The mark holds up from 128px down to 24px. Below 24px, use the mark alone, never the wordmark.">
        <Tile big cap="Minimum sizes" inStyle={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "clamp(16px, 4vw, 48px)", flexWrap: "wrap" }}>
          {[128, 96, 64, 48, 32, 24].map((s) => (
            <div key={s} style={{ display: "grid", justifyItems: "center", gap: 10 }}><Mark size={s} /><span className="bg-t-cap" style={{ margin: 0 }}>{s}px</span></div>
          ))}
        </Tile>
      </Sec>

      <Sec id="logo-colors" title="Logo colors"
        intro="On light grounds the bubble is yellow over plum. On dark grounds the bottom half turns tomato, so the mark never sinks into the background. The wordmark follows: plum on light, cream on dark.">
        <div className="bg-grid g2">
          {COLORS.map(([l, bg, dark]) => (
            <Tile key={l} cap={l} bg={bg} dark={dark}><Lockup size={80} dark={dark} /></Tile>
          ))}
        </div>
      </Sec>

      <Sec id="misuse" title="Misuse" intro="Keep the mark as it was drawn. Don’t recolor, stretch, rotate or add effects to it.">
        <div className="bg-grid g4 keep2">
          {MISUSE.map(([l, st]) => (
            <Tile key={l} cap={l}><div style={st}><Mark size={96} /></div><span className="bg-strike" /></Tile>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
