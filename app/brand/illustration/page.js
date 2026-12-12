"use client";
import { Page, Sec, Tile } from "../kit";

const TAIL = "M0 0H120.565C127.783 0 130.675 2.59375 130.675 7.7793V93.333C218.728 24.6238 288.026 0 364.532 0C367.419 0 370.279 0.0278 373.11 0.0977L373.333 0H420V200H0Z";
const img = { display: "block", width: "100%", height: "100%", objectFit: "cover", borderRadius: 4 };

export default function Illustration() {
  return (
    <Page title="Illustration" lede="Illustration points at what matters. A teacher’s pen on the page, and the bubble from the logo used as a shape: small, deliberate marks that make anything feel like Memrise.">
      <Sec id="style" title="Style" intro="Circles, underlines, brackets and arrows, like a teacher’s pen on a page. They point at the one word that matters. One or two per layout, never more.">
        <div className="bg-grid g3">
          {[["04", "Underline · Memorize it."], ["08", "Brackets and loops"], ["14", "Arrow and squiggle"]].map(([n, c]) => (
            <Tile key={n} cap={c} style={{ padding: 0, minHeight: 0 }} inStyle={{ aspectRatio: "2 / 3" }}><img src={`/brand/poster-${n}.webp`} alt={c} loading="lazy" style={img} /></Tile>
          ))}
        </div>
      </Sec>

      <Sec id="marks" title="Marks" intro="Hand-drawn loops, arrows and stars, like notes in a learner’s notebook pointing to what matters. Always plum, always drawn, never a vector arrow.">
        <div className="bd-marks">
          {[["loop", "Loop · circle the word"], ["coil-arrow", "Coil · this way"], ["squiggle", "Squiggle · say it out loud"], ["star", "Star · the one to remember"], ["arrow-down", "Arrow · look here"], ["box", "Dashed box · fill it in"], ["swash", "Swash · an underline with a flourish"]].map(([f, c]) => (
            <Tile key={f} cap={c} bg="#f3f4ef" inStyle={{ aspectRatio: "4 / 3", padding: "0 14%" }}><img src={`/brand/marks/${f}.png`} alt={c} style={{ display: "block", maxWidth: "100%", maxHeight: 120, objectFit: "contain" }} /></Tile>
          ))}
          <Tile cap="Together, on a poster" bg="#f3f4ef" inStyle={{ aspectRatio: "4 / 3", position: "relative", overflow: "hidden", borderRadius: 4 }}><img src="/brand/poster-14.webp" alt="Marks on a poster" loading="lazy" style={{ ...img, position: "absolute", inset: 0, objectFit: "contain" }} /></Tile>
        </div>
      </Sec>

      <Sec id="patterns" title="Patterns" intro="The tail of the logo’s speech bubble is the brand’s signature shape. It cuts into photos, holds headlines and turns cards into things people say.">
        <div className="bg-grid g2">
          <Tile cap="The curve · lesson headers and cards" bg="var(--plum)" dark style={{ padding: "48px 0 20px" }} inStyle={{ placeItems: "end stretch" }}>
            <svg viewBox="0 0 420 200" style={{ display: "block", width: "100%" }}><path d={TAIL} fill="#FFCF00" /></svg>
          </Tile>
          <Tile cap="Bubbles · flash cards and chat" bg="#f3f2ec" inStyle={{ display: "grid", gap: 14, placeItems: "stretch", alignContent: "center", padding: "0 6%" }}>
            {[["#FFCF00", "커피 한 잔 주세요."], ["#E1B3E3", "포장이요!"], ["#430B27", "네, 잠시만요."]].map(([c, t], i) => (
              <div key={t} style={{ justifySelf: i === 2 ? "end" : "start", position: "relative", marginBottom: 12 }}>
                <div style={{ background: c, color: i === 2 ? "#FEFFF8" : "#430B27", padding: "14px 20px", borderRadius: 20, fontFamily: "var(--ko)", fontSize: 20 }}>{t}</div>
                <svg width="28" height="16" viewBox="0 0 28 16" style={{ position: "absolute", top: "100%", [i === 2 ? "right" : "left"]: 22, transform: i === 2 ? "scaleX(-1)" : undefined }}><path d="M0 0H28C18 0 9 4 0 16Z" fill={c} /></svg>
              </div>
            ))}
          </Tile>
        </div>
        <div className="bg-grid g3">
          {[["02", "The tail cutting into a photo"], ["13", "Bubbles as graphic shapes"], ["06", "The tail as a frame"]].map(([n, c]) => (
            <Tile key={n} cap={c} style={{ padding: 0, minHeight: 0 }} inStyle={{ aspectRatio: "2 / 3" }}><img src={`/brand/poster-${n}.webp`} alt={c} loading="lazy" style={img} /></Tile>
          ))}
        </div>
      </Sec>
    </Page>
  );
}
