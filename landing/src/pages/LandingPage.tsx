import type { NavigationId, PanelId } from "../types";
import usePageMotion from "../hooks/usePageMotion";
import useEntryIntro from "../hooks/useEntryIntro";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import EntryIntro from "../components/intro/EntryIntro";
import Header from "../components/layout/Header";
import ContentPanel from "../components/layout/ContentPanel";
import Hero from "../components/sections/Hero";
import Introduction from "../components/sections/Introduction";
import Curriculum from "../components/sections/Curriculum";
import Experience from "../components/sections/Experience";
import Heritage from "../components/sections/Heritage";
import Directors from "../components/sections/Directors";
import Admissions from "../components/sections/Admissions";
import Closing from "../components/sections/Closing";

export default function LandingPage() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [activePanel, setActivePanel] = useState<PanelId | null>(null);
  const [introVisible, setIntroVisible] = useEntryIntro();
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    document.title = "ChinThai Exclusive — หลักสูตรเครือข่ายธุรกิจจีน–ไทย";
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPaused(query.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const { handlePointerMove, resetPointer } = usePageMotion({
    pageRef,
    heroRef,
    paused,
  });

  function openPanel(panel: PanelId) {
    if (panel === "enquire") {
      navigate("/apply");
      return;
    }
    setActivePanel(panel);
  }

  function navigateToSection(key: NavigationId) {
    if (key === "enquire") {
      navigate("/apply");
      return;
    }
    const destinations: Partial<Record<NavigationId, string>> = {
      programme: "programme",
      experience: "experience",
      approach: "team",
    };
    const destination = destinations[key];
    if (!destination) {
      setActivePanel(key);
      return;
    }
    setActivePanel(null);
    requestAnimationFrame(() =>
      document.getElementById(destination)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      }),
    );
  }

  return (
    <>
      {introVisible && <EntryIntro onComplete={setIntroVisible} />}
      <div
        ref={pageRef}
        lang="th"
        inert={introVisible}
        className={`page${paused ? " motion-paused" : ""}`}
      >
        <Header
          headerRef={headerRef}
          onOpen={openPanel}
          onNavigate={navigateToSection}
          activePanel={activePanel}
          language="th"
        />
        <main>
          <Hero
            heroRef={heroRef}
            paused={paused}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
            onNavigate={navigateToSection}
            onToggleMotion={() => setPaused((value) => !value)}
          />
          <Introduction onOpen={openPanel} />
          <Curriculum />
          <Experience onOpen={openPanel} />
          <Heritage />
          <Directors />
          <Admissions />
          <Closing onOpen={openPanel} />
        </main>
        <ContentPanel
          activePanel={activePanel}
          onOpen={openPanel}
          onNavigate={navigateToSection}
          onClose={() => setActivePanel(null)}
          language="th"
        />
      </div>
    </>
  );
}
