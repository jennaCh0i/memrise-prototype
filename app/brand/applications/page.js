"use client";
import { Page, Sec, Phone, Mosaic, Tile, Mark } from "../kit";

const POSTERS = [["01", "memrise, unscripted"], ["02", "Learn the words that locals live by."], ["03", "Get the joke!"], ["04", "Memorize it. Memrise it. Master it."], ["05", "For conversations that change direction"], ["06", "For everyday life"], ["07", "Real phrases for real moments."], ["08", "Hello · everything in between · Goodbye"], ["13", "Learn → Live it"], ["14", "Practice everyday language."]];
const HERO = [["10-home", "Home · countdown to Seoul"], ["11-lessons", "Lessons · day by day"], ["22-scene-listen", "Scene · listen to a local"], ["23-scene-speak", "Scene · your turn"], ["12-flashcards", "Flash cards · decks"], ["40-live-room", "Community · speaking room"]];

function AppIcon({ size, dark }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.225, background: dark ? "#2a2a28" : "#F3F4EF", display: "grid", placeItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,.18)" }}>
      <Mark size={size * 0.62} bottom={dark ? "#EC4E32" : "#4F002B"} />
    </div>
  );
}

export default function Applications() {
  return (
    <Page title="Applications" lede="A selection of the brand in use, showing how the bubble, the colors and real faces come together: on walls, on billboards, on the phone in your pocket and on your lock screen.">
      <section id="in-use" className="bg-sec bg-reveal" style={{ borderTop: 0 }}>
        <Mosaic items={[
          ["/brand/poster-wall.webp", "full", "Poster wall, street mockup", "center 55%"],
          ["/brand/billboard-11.webp", "half", "Seriously. You can go past ‘gracias’.", null, "2000 / 619"],
          ["/brand/billboard-12.webp", "half", "The best dishes aren’t on the English menu.", null, "2000 / 619"],
          ["/brand/poster-01.webp", "third", "memrise, unscripted", null, "2 / 3"],
          ["/brand/poster-04.webp", "third", "Memorize it. Memrise it. Master it.", null, "2 / 3"],
          ["/brand/poster-13.webp", "third", "Learn → Live it", null, "2 / 3"],
          ["/brand/billboard-10.webp", "full", "Learn the words that locals live by.", "center 40%"],
        ]} />
        <div style={{ height: 76 }} />
      </section>

      <Sec id="posters" title="Posters" intro="Each poster leads with one real moment and one line. Yellow, plum and cream do most of the work; photos carry the warmth.">
        <div className="bg-grid g5 keep2">
          {POSTERS.map(([n, c]) => <figure key={n} className="bg-fig"><img src={`/brand/poster-${n}.webp`} alt={c} loading="lazy" style={{ display: "block", width: "100%", borderRadius: 4 }} /><figcaption className="bg-cap2">{c}</figcaption></figure>)}
        </div>
      </Sec>

      <Sec id="app-icon" title="App icon" intro="The mark, alone, in the iOS rounded square: yellow over plum on cream, so it reads at every size and in dark mode. It is what people see on their phone before anything else.">
        <div className="bg-grid g2">
          <Tile cap="Home screen" bg="linear-gradient(160deg, #b1c2fa, #e1b3e3)">
            <div style={{ display: "grid", justifyItems: "center", gap: 10 }}><AppIcon size={140} /><span style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>Memrise</span></div>
          </Tile>
          <Tile cap="Sizes · dark mode" bg="#1d1c1b" dark>
            <div style={{ display: "flex", gap: 22, alignItems: "flex-end" }}>{[120, 76, 48].map((s) => <AppIcon key={s} size={s} dark />)}</div>
          </Tile>
        </div>
      </Sec>

      <Sec id="screens" title="Hero UI screens" intro="The app as it runs today, captured from the live prototype. Cream backgrounds, plum type, one yellow moment per screen, and the bubble tail wherever a photo meets the page.">
        <div className="bg-grid g3 keep2" style={{ gap: 28 }}>
          {HERO.map(([f, c]) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={c} />)}
        </div>
      </Sec>

      <Sec id="widgets" title="Widgets & lock screen" intro="The phrase you need next, before you need it. Widgets show the word of the day, today’s lesson, or the countdown and how ready you are.">
        <div className="bg-grid g3" style={{ alignItems: "start" }}>
          <figure className="bg-fig span2"><img src="/brand/widgets.webp" alt="Widgets" loading="lazy" style={{ display: "block", width: "100%", borderRadius: 4, background: "#444" }} /><figcaption className="bg-cap2">Widgets · word, lesson, app, small and large</figcaption></figure>
          <Phone src="/brand/screens/05-onboarding-widget.webp" cap="Lock screen · set up in onboarding" />
        </div>
      </Sec>
    </Page>
  );
}
