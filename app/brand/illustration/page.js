"use client";
import { Page, Sec, Tile } from "../kit";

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
          <Tile cap="Together, on a poster" bg="#f3f4ef" inStyle={{ aspectRatio: "4 / 3", position: "relative", overflow: "hidden", borderRadius: 4 }}><img src="/brand/poster-14.webp" alt="Marks on a poster" loading="lazy" style={{ ...img, position: "absolute", top: 0, left: 0, height: "calc(100% - 26px)", objectFit: "contain" }} /></Tile>
        </div>
      </Sec>

    </Page>
  );
}
