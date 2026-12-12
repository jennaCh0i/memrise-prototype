"use client";
import { Page, Sec, Phone, Mosaic, Fig } from "../kit";
import { BoardWidgets } from "../board";

const POSTERS = [["01", "memrise, unscripted"], ["02", "Learn the words that locals live by."], ["03", "Get the joke!"], ["04", "Memorize it. Memrise it. Master it."], ["05", "For conversations that change direction"], ["06", "For everyday life"], ["07", "Real phrases for real moments."], ["08", "Hello · everything in between · Goodbye"], ["13", "Learn → Live it"], ["14", "Practice everyday language."]];
const HERO = [["10-home", "Home · countdown to Seoul"], ["11-lessons", "Lessons · day by day"], ["22-scene-listen", "Scene · listen to a local"], ["23-scene-speak", "Scene · your turn"], ["12-flashcards", "Flash cards · decks"], ["40-live-room", "Community · speaking room"]];

export default function Applications() {
  return (
    <Page title="Applications" lede="A selection of the brand in use, showing how the bubble, the colors and real faces come together: on walls, on billboards, on the phone in your pocket and on your lock screen.">
      <section id="in-use" className="bg-sec bg-reveal" style={{ borderTop: 0, paddingBottom: 76 }}>
        <Mosaic items={[
          ["/brand/mockup/poster-street.webp", "full", "Five posters on a street hoarding", null, "1672 / 941"],
          ["/brand/mockup/billboard-hello.webp", "full", "Hello, everything in between, goodbye. Billboard on a street fence", null, "1933 / 814"],
          ["/brand/mockup/banner-words.webp", "row", "Learn the words that locals live by, on a building", null, "1758 / 1979"],
          ["/brand/mockup/billboard-gracias.webp", "row", "Seriously. You can go past gracias. Roadside billboard", null, "1981 / 1188"],
          ["/brand/mockup/phone-table.webp", "full", "The app on a phone, on a wooden table", "center 55%", "16 / 9"],
        ]} />
      </section>

      <Sec id="posters" title="Posters" intro="Each poster leads with one real moment and one line. Yellow, plum and cream do most of the work; photos carry the warmth.">
        <div className="bg-grid g5 keep2">
          {POSTERS.map(([n, c]) => <figure key={n} className="bg-fig"><img src={`/brand/poster-${n}.webp`} alt={c} loading="lazy" style={{ display: "block", width: "100%", borderRadius: 4 }} /><figcaption className="bg-cap2">{c}</figcaption></figure>)}
        </div>
      </Sec>

      <Sec id="app-icon" title="App icon" intro="The mark, alone, in a rounded square: yellow over plum, so it stands out in the dock at any size. It is what people see before anything else.">
        <Fig src="/brand/icon/dock.webp" alt="The Memrise app icon in the dock" cap="In the dock" ratio="1980 / 1104" />
      </Sec>

      <Sec id="screens" title="App screens" intro="The app as it runs today, from the live app. Cream backgrounds, plum type, one yellow moment per screen, and the bubble tail wherever a photo meets the page.">
        <div className="bg-grid g3 keep2 pres-6" style={{ gap: 28 }}>
          {HERO.map(([f, c]) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={c} />)}
        </div>
      </Sec>

      <Sec id="widgets" title="Widgets & lock screen" intro="Korean on your home and lock screen, so a quick glance becomes a tiny lesson: the word of the day, the countdown, today’s lesson, a live room, a game turn, a nudge and Pro.">
        <BoardWidgets />
        <div className="bg-grid g3" style={{ marginTop: 20, alignItems: "start" }}>
          <div />
          <Phone src="/brand/screens/05-onboarding-widget.webp" cap="Lock screen · set up in onboarding" />
          <div />
        </div>
      </Sec>
    </Page>
  );
}
