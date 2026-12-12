"use client";
import { Page, Sec, Tile } from "../kit";
import { BrandIcon, ICON_SET } from "../board";

const PRINCIPLES = [
  ["chat", "Two colors only: Memrise yellow and plum."],
  ["calendar", "Filled and rounded, never outlined."],
  ["search", "Simple enough to read at a glance."],
];

export default function Iconography() {
  return (
    <Page title="Iconography" lede="Icons help people find their way without reading twice. Ours are filled, rounded and stroke-free, drawn in Memrise yellow and plum, and simple enough to read at a glance.">
      <Sec id="icons" title="Icons" intro="The set the app runs on: lessons, reminders, streaks, the community and the profile. Yellow carries the shape, plum picks out the detail.">
        <Tile big cap="The set · 14 icons" bg="#f3f4ef" inStyle={{ padding: "56px 6%" }}>
          <div className="bd-icons" style={{ width: "100%" }}>{ICON_SET.map((n) => <BrandIcon key={n} name={n} size={64} />)}</div>
        </Tile>
      </Sec>

      <Sec id="principles" title="Principles" intro="A few qualities run through the whole set. New icons should follow them so they sit comfortably next to the rest.">
        <div className="bg-grid g3">
          {PRINCIPLES.map(([n, t]) => (
            <figure key={n} className="bg-fig">
              <Tile bg="#f3f4ef"><BrandIcon name={n} size={96} /></Tile>
              <p style={{ fontSize: 14, lineHeight: "19.6px", color: "var(--ink)", marginTop: 10 }}>{t}</p>
            </figure>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
