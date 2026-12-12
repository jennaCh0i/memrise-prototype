"use client";
import { Page, Sec } from "./kit";

const STATS = [["70M+", "registered learners"], ["20+", "languages"], ["4.8", "App Store rating"]];
const BELIEFS = [
  ["Built for serious learners", "A positioning line, not a feature: this isn’t a gamified app for dabbling. It’s for people who actually want to speak."],
  ["AI as a guide, not the teacher", "AI sets up and tailors the plan. People do the teaching."],
  ["Real conversations, real context", "No random drills. Practice is built around real situations with stakes and tone."],
  ["People need people", "Real human feedback in the loop: a native speaker checking in, not just an algorithm scoring you."],
];

export default function Introduction() {
  return (
    <Page title="Brand guidelines"
      lede="Memrise is the language app for people with a real reason to speak. This is an introduction to who we are, what we stand for, and how the brand shows up everywhere.">
      <Sec id="who-we-are" title="Who we are"
        intro="Memrise is a language app for people with a real reason to speak. Since 2010 we have taught language the way people actually use it, through real people saying real things, so learners can use a language in real life, not just pass a test.">
        <div className="bg-grid g3">{STATS.map(([n, l]) => <div key={l} className="bg-stat"><b>{n}</b><span>{l}</span></div>)}</div>
      </Sec>

      <Sec id="what-we-stand-for" title="What we stand for"
        intro="Four beliefs sit behind the brand and every decision in this guide."
        items={BELIEFS} />

      <Sec id="about-this-guide" title="About this guide"
        intro="This guide shows how Memrise looks, sounds and behaves. Use it whenever you make something in the brand’s name, from a poster to a lesson screen, so everything feels like it came from the same voice." />

      <Sec id="contact" title="Contact"
        intro="Questions about the brand, or need a file that isn’t here? Write to the Memrise brand team and we’ll help. Logos, fonts and design files are all under Resources." />
    </Page>
  );
}
