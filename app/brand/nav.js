// Brand guidelines — page order follows the CD5 presentation template:
// Brand overview → Proposal → Brand identity → Applications → Prototype → Wrap-up.
export const PAGES = [
  { slug: "", coverTitle: "Brand\nGuidelines", cover: { bg: "#430B27", fg: "#FEFFF8", full: true, pattern: true }, title: "Introduction", group: "Brand overview",
    anchors: [["overview", "Overview"], ["about", "About Memrise"], ["current-state", "Current state"], ["pain-points", "Pain points"], ["insights", "Insights & needs"]],
    keywords: "about memrise research problem pain points insights audience needs" },
  { slug: "strategy", cover: { bg: "#FFCF00", fg: "#430B27" }, title: "Strategy", group: "Proposal",
    anchors: [["rebrand", "Rebrand strategy"], ["mission", "Mission"], ["keywords", "Key words"], ["tagline", "Tagline"], ["voice", "Voice"], ["people", "Who it’s for"], ["scenarios", "User scenarios"], ["ia", "IA & user flow"]],
    keywords: "positioning mission statement keywords attributes tagline more than hello tone voice auntie warm personas scenarios ia information architecture user flow" },
  { slug: "logo", cover: { bg: "#F3F4EF", fg: "#430B27", mark: true }, title: "Logo", group: "Brand identity",
    anchors: [["mark", "Mark"], ["origin", "Origin"], ["lockups", "Lockups"], ["clear-space", "Clear space"], ["scale", "Scale"], ["app-icon", "App icon"], ["motion", "Logo animation & splash"], ["misuse", "Misuse"]],
    keywords: "logo mark speech bubble wordmark lockup clearspace clear space app icon splash animation motion" },
  { slug: "color", cover: { bg: "#E1B3E3", fg: "#111111" }, title: "Color", group: "Brand identity",
    anchors: [["palette", "Palette"], ["proportion", "Proportion"], ["pairings", "Pairings"], ["lesson-colors", "Lesson colors"], ["misuse", "Misuse"]],
    keywords: "color colour palette plum yellow tomato lilac periwinkle cream khaki hex rgb contrast pairings" },
  { slug: "typography", cover: { bg: "#B1C2FA", fg: "#111111" }, title: "Typography", group: "Brand identity",
    anchors: [["typefaces", "Typefaces"], ["scale", "Type scale"], ["korean", "Korean & other scripts"], ["numbers", "Numbers"]],
    keywords: "typography type font faire octave dm sans faustina noto sans kr korean scale" },
  { slug: "elements", cover: { bg: "#EC4E32", fg: "#FEFFF8", bubbles: true }, title: "Brand elements", group: "Brand identity",
    anchors: [["bubble", "The bubble tail"], ["marks", "Hand-drawn marks"], ["photography", "Photography"], ["iconography", "Iconography"], ["components", "UI components"], ["corners", "Corners"]],
    keywords: "brand elements shapes texture speech bubble tail illustration iconography icons photography corners ui components buttons chips tab bar" },
  { slug: "applications", cover: { bg: "#222121", fg: "#FEFFF8", img: "/brand/poster-wall.webp" }, title: "Applications", group: "Applications",
    anchors: [["overview", "Overview"], ["posters", "Posters"], ["billboards", "Billboards"], ["screens", "Hero UI screens"], ["widgets", "Widgets & lock screen"]],
    keywords: "applications posters billboard mockup ui screens hero widgets lock screen" },
  { slug: "prototype", cover: { bg: "#430B27", fg: "#FFCF00" }, title: "Prototype", group: "Prototype",
    anchors: [["try-it", "Try it"], ["scenario-1", "1 · Tell the app your life"], ["scenario-2", "2 · Rehearse with a local"], ["scenario-3", "3 · Pocket cards"], ["scenario-4", "4 · Speaking room"], ["iphone", "On iPhone"]],
    keywords: "prototype scenarios onboarding lesson scene flash cards speaking room live iphone xcode" },
  { slug: "wrap-up", cover: { bg: "#FFCF00", fg: "#430B27" }, title: "Wrap-up", group: "Wrap-up",
    anchors: [["mission", "Back to the mission"], ["ai", "AI acknowledgments"], ["resources", "Resources"]],
    keywords: "wrap up mission ai acknowledgments resources thank you links figma github" },
];
export const href = (p) => (p.slug ? `/brand/${p.slug}` : "/brand");
export const UPDATED = "Updated Dec 12, 2026";
export const BYLINE = "Jenna Choi · Communication Design 5: Visual IxD · Fall 2026";
