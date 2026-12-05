"use client";
import { Page, Sec, Fig, Phone } from "../kit";

const POSTERS = [["01", "memrise, unscripted"], ["02", "Learn the words that locals live by."], ["03", "Get the joke!"], ["04", "Memorize it. Memrise it. Master it."], ["05", "For conversations that change direction"], ["06", "For everyday life"], ["07", "Real phrases for real moments."], ["08", "Hello · everything in between · Goodbye"], ["13", "Learn → Live it"], ["14", "Practice everyday language."]];
const HERO = [["10-home", "Home · countdown to Seoul"], ["11-lessons", "Lessons · day by day"], ["22-scene-listen", "Scene · listen to a local"], ["23-scene-speak", "Scene · your turn"], ["12-flashcards", "Flash cards · decks"], ["40-live-room", "Community · speaking room"]];

export default function Applications() {
  return (
    <Page title="Applications" lede="The brand out in the world: on walls, on billboards, on the phone in your pocket and on your lock screen.">
      <Sec id="overview" title="Overview">
        <div className="bg-grid"><Fig src="/brand/poster-wall.webp" cap="Poster wall · street mockup" /></div>
      </Sec>

      <Sec id="posters" title="Posters" intro="Each poster leads with one real moment and one line. Yellow, plum and cream do most of the work; photos carry the warmth.">
        <div className="bg-grid g5 keep2">
          {POSTERS.map(([n, c]) => <Fig key={n} src={`/brand/poster-${n}.webp`} cap={c} />)}
        </div>
      </Sec>

      <Sec id="billboards" title="Billboards" intro="Wide formats keep the line big and the photo honest. The supporting line — “Seriously. You can go past ‘gracias’.” — lives here.">
        <div className="bg-grid g2">
          <Fig src="/brand/billboard-10.webp" cap="Learn the words that locals live by." />
          <Fig src="/brand/billboard-09.webp" cap="Learn language for life unscripted…" />
          <Fig src="/brand/billboard-11.webp" cap="Seriously. You can go past ‘gracias’." />
          <Fig src="/brand/billboard-12.webp" cap="The best dishes aren’t on the English menu." />
        </div>
      </Sec>

      <Sec id="screens" title="Hero UI screens" intro="The app as it runs today — captured from the live prototype. Cream backgrounds, plum type, one yellow moment per screen, and the bubble tail wherever a photo meets the page.">
        <div className="bg-grid g3 keep2" style={{ gap: 28 }}>
          {HERO.map(([f, c]) => <Phone key={f} src={`/brand/screens/${f}.webp`} cap={c} />)}
        </div>
      </Sec>

      <Sec id="widgets" title="Widgets & lock screen" intro="The phrase you need next, before you need it. Widgets show the word of the day, today’s lesson, or the countdown and how ready you are.">
        <div className="bg-grid g3" style={{ alignItems: "start" }}>
          <div style={{ gridColumn: "span 2" }}><Fig src="/brand/widgets.webp" cap="Widgets · word, lesson, app — small and large" bg="#444" /></div>
          <Phone src="/brand/screens/05-onboarding-widget.webp" cap="Lock screen · set up in onboarding" />
        </div>
      </Sec>
    </Page>
  );
}
