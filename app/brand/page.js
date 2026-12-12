"use client";
import { Page, Sec } from "./kit";

const STATS = [["70–87M", "registered learners (figures vary by source)"], ["20+", "languages offered"], ["4.8", "App Store rating · 287,000+ ratings"], ["2.67", "out of 5 · user-flow rating (Mobbin)"], ["2018", "last funding round, while competitors scaled"]];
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
        intro="Memrise is a London-based language app, launched in 2010 as a flashcard and spaced-repetition tool. It has grown into a video-based, AI-assisted platform built around native-speaker content. Its mission: help people learn a language well enough to use it in real life, not just pass a test.">
        <div className="bg-grid g5 keep2">{STATS.map(([n, l]) => <div key={l} className="bg-stat"><b>{n}</b><span>{l}</span></div>)}</div>
      </Sec>

      <Sec id="what-we-stand-for" title="What we stand for"
        intro="Four beliefs sit behind the rebrand and every decision in this guide. They come from the committed adult learner, 25 to 40, who already kept a streak somewhere else and still froze when it counted."
        items={BELIEFS} />

      <Sec id="about-this-guide" title="About this guide"
        intro="This guide shows how Memrise looks, sounds and behaves after the rebrand. Use it whenever you make something in the brand’s name, from a poster to a lesson screen. It ends with the prototype itself, so you can see every rule at work in the app." />

      <Sec id="contact" title="Contact"
        intro={["Made by Jenna Choi for Communication Design 5: Visual IxD, ArtCenter College of Design, Fall 2026.", "The design files live in Figma and the app’s code on GitHub. Both are linked under Resources."]} />
    </Page>
  );
}
