"use client";
import { useEffect, useState } from "react";
import { Page, Sec, Tile } from "../kit";
import { LogoReveal } from "@/components/Splash";

// The logo reveal from the app's splash, replayed on a loop (live vectors, same code as the app).
function LogoLoop({ style }) {
  const [run, setRun] = useState(0);
  useEffect(() => { const t = setInterval(() => setRun((r) => r + 1), 3600); return () => clearInterval(t); }, []);
  return <LogoReveal key={run} style={style} />;
}
const STEPS = [
  ["The bubble appears", 0, 0.33, "A wipe uncovers the yellow bubble from its tail upwards, on a full plum screen.", "var(--yellow)"],
  ["The plum closes in", 0.57, 1.23, "The plum square shrinks from beyond the screen down to the app icon.", "var(--plum)"],
  ["The tomato echo", 0.87, 1.43, "A tomato square follows a beat behind, then tucks under the plum icon.", "var(--tomato)"],
  ["It lands", 1.43, 1.97, "The icon holds on cream, then fades into the first screen.", "#cfccc0"],
];
const T = 1.97;

export default function Motion() {
  return (
    <Page title="Motion" lede="The brand moves once, on purpose: the mark builds itself every time the app opens. It takes about two seconds, drawn frame by frame at 30 frames a second, and then gets out of the way.">
      <Sec id="timing" title="Timing" intro="Four beats, overlapping, in 59 frames. The plum and the tomato move on the same easing, one after the other, so the icon seems to land with a small echo.">
        <Tile big cap="Logo reveal · 59 frames at 30 fps ≈ 1.97 s" inStyle={{ display: "grid", placeItems: "stretch", alignContent: "center", gap: 18, padding: "0 4%" }}>
          {STEPS.map(([l, a, b, d, c]) => (
            <div key={l} style={{ display: "grid", gridTemplateColumns: "minmax(140px, 220px) 1fr", gap: 24, alignItems: "center" }}>
              <div><div style={{ fontSize: 14, color: "var(--ink)" }}>{l}</div><div style={{ fontSize: 12, color: "var(--ink2)" }}>{`${a.toFixed(2)}–${b.toFixed(2)} s`}</div></div>
              <div style={{ position: "relative", height: 28, borderRadius: 999, background: "#e0e0e0" }}>
                <div title={d} style={{ position: "absolute", top: 0, bottom: 0, left: `${(a / T) * 100}%`, width: `${((b - a) / T) * 100}%`, borderRadius: 999, background: c }} />
              </div>
            </div>
          ))}
        </Tile>
      </Sec>

      <Sec id="in-use" title="In use" intro="The yellow bubble rises out of a full plum screen, the plum closes in to the app icon with a tomato echo behind it, and it lands on cream. It plays once every time the app opens, then fades into the welcome screen.">
        <div className="bg-grid g3">
          <Tile big className="span2" cap="Logo animation · on a loop here" bg="#f3f4ef" style={{ padding: 0 }}><div style={{ position: "relative", width: "100%", height: "100%", minHeight: 448 }}><LogoLoop style={{ position: "absolute", inset: 0 }} /></div></Tile>
          <Tile big cap="Splash screen · first open">
            <div className="bg-phone" style={{ width: "min(100%, 200px)", lineHeight: 0 }}><div style={{ aspectRatio: "420 / 912", borderRadius: 36, overflow: "hidden", background: "#f6f4f0" }}><LogoLoop /></div></div>
          </Tile>
        </div>
      </Sec>
    </Page>
  );
}
