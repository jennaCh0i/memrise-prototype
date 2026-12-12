"use client";
import { Page, Sec, Mosaic } from "../kit";

const PRINCIPLES = [
  ["Real people, mid-conversation", "Laughing, ordering, explaining. Faces and voices are the visual signature, never mascots."],
  ["Warm daylight", "Natural light and real places: a café counter, a street corner, a kitchen."],
  ["Candid framing", "Caught in the moment. No stock smiles at the camera."],
];

export default function Photography() {
  return (
    <Page title="Photography" lede="Our photography shows the conversation, not the lesson: people laughing, ordering and explaining in the places they actually talk. Real faces carry the warmth of the brand.">
      <Sec id="principles" title="Principles" intro="Three qualities make a photograph ours. Check a new image against each of them before it is used." items={PRINCIPLES} />
      <Sec id="image" title="Image" intro="Candid photos of real people mid-conversation, in warm natural light, instead of posed stock shots.">
        <div className="bd-photos" style={{ aspectRatio: "1211 / 285" }}>
          {[["photo-0", 190, "Friends laughing on a street"], ["photo-1", 401, "Laughing, close up"], ["photo-2", 193, "A selfie with friends"], ["photo-3", 427, "Students talking on the steps"]].map(([f, w, a]) => (
            <div key={f} style={{ flex: `${w} 1 0`, minWidth: 0 }}><img src={`/brand/photo/${f}.webp`} alt={a} loading="lazy" /></div>
          ))}
        </div>
      </Sec>
      <Sec id="style" title="Style" intro="A set of images that sets the tone. New photography should sit comfortably beside these.">
        <Mosaic items={[
          ["/brand/billboard-10.webp", "full", "Friends mid-laugh", "center 40%"],
          ["/brand/poster-03.webp", "third", "Mid-laugh, close", null, "2 / 3"],
          ["/brand/poster-07.webp", "third", "In the city, in motion", null, "2 / 3"],
          ["/brand/poster-02.webp", "third", "Real places", null, "2 / 3"],
        ]} />
      </Sec>
    </Page>
  );
}
