"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Splash from "./Splash";
import Shortcuts from "@/components/Shortcuts";
import { getSvgPath } from "figma-squircle";

// Every screen is laid out in Figma's 420 × 912 units and zoomed to fit the device.
// On a phone it fills the screen; on a laptop it shows as a plain 420-wide screen with shortcuts on the left.
const Ctx = createContext({ height: 912 });
export const usePhone = () => useContext(Ctx);

export default function Phone({ children }) {
  // The brand-guidelines site (/brand) is a normal web page, not a phone screen.
  if (usePathname()?.startsWith("/brand")) return children;
  return <PhoneFrame>{children}</PhoneFrame>;
}

// Desktop frame: the orange iPhone bezel (public/bezel.png, 405 × 828 with a see-through screen at
// x 22–382, y 20–807). It is scaled so its screen is exactly 420 app units wide.
const BZ = 420 / 361;
const BEZEL = { w: 405 * BZ, h: 828 * BZ, x: 22 * BZ, y: 20 * BZ, screenH: Math.round(788 * BZ) };

function PhoneFrame({ children }) {
  const [fit, setFit] = useState({ zoom: 1, height: BEZEL.screenH, framed: true });
  const [navOpen, setNavOpen] = useState(true);
  useEffect(() => { if (localStorage.getItem("memrise-nav") === "closed") setNavOpen(false); }, []);
  const toggleNav = (v) => { setNavOpen(v); localStorage.setItem("memrise-nav", v ? "open" : "closed"); };

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      // Home-screen app on iPhone: iOS reports a window shorter than the screen
      // (it leaves out the status bar / home indicator). Use the full screen height there.
      const standalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
      const h = standalone ? Math.max(window.screen.height, window.innerHeight) : window.innerHeight;
      if (w < 520) {
        const zoom = w / 420;
        setFit({ zoom, height: Math.round(h / zoom), framed: false, screenH: h });
      } else {
        setFit({ zoom: Math.min(1, (h - 48) / BEZEL.h), height: BEZEL.screenH, framed: true });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const app = (
    <>
      <Ctx.Provider value={{ height: fit.height, framed: fit.framed }}>{children}</Ctx.Provider>
      <Splash />
    </>
  );

  if (!fit.framed) {
    return (
      <main className="stage" style={{ background: "#f7f6f2", position: "fixed", inset: 0, height: "auto", overflow: "hidden", placeItems: "start center" }}>
        <div className="phone" style={{ zoom: fit.zoom, height: fit.height }}>{app}</div>
      </main>
    );
  }

  return (
    <main className={`stage stage-framed${navOpen ? " nav-open" : ""}`}>
      <Shortcuts open={navOpen} onToggle={toggleNav} />
      <div className="bezel" style={{ zoom: fit.zoom, width: BEZEL.w, height: BEZEL.h }}>
        {/* The screen sits under the bezel; its squircle corners tuck behind the bezel's inner edge. */}
        <div className="phone" style={{ position: "absolute", left: BEZEL.x, top: BEZEL.y, height: fit.height,
          clipPath: `path('${getSvgPath({ width: 420, height: fit.height, cornerRadius: 62, cornerSmoothing: 0.6 })}')` }}>
          {app}
        </div>
        <img className="bezel-img" src="/bezel.png" alt="" draggable={false} />
      </div>
    </main>
  );
}
