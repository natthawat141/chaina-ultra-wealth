import type { RefObject } from "react";
import type { Language, Navigate, OpenPanel, PanelId } from "../../types";
import Brand from "../common/Brand";
import InterfaceIcon from "../common/InterfaceIcon";
import ApplicationButton from "../common/ApplicationButton";
import Navigation from "./Navigation";
import { interfaceLabels } from "../../data/navigation";
import useHeaderMotion from "../../hooks/useHeaderMotion";

export default function Header({
  onOpen,
  onNavigate,
  headerRef,
  activePanel,
  language,
}: {
  onOpen: OpenPanel;
  onNavigate: Navigate;
  headerRef: RefObject<HTMLElement | null>;
  activePanel: PanelId | null;
  language: Language;
}) {
  useHeaderMotion(headerRef, activePanel !== null);

  return (
    <header ref={headerRef} className="masthead">
      <button
        className="language-toggle utility-button text-button"
        aria-label="เลือกภาษา"
        aria-haspopup="dialog"
        aria-controls="content-panel"
        aria-expanded={activePanel === "language"}
        onClick={() => onOpen("language")}
      >
        <InterfaceIcon name="globe" />
        <span className="utility-caption">TH</span>
      </button>
      <Brand />
      <ApplicationButton
        label={interfaceLabels[language].enquire}
        onClick={() => onOpen("enquire")}
      />
      <button
        className="menu-toggle utility-button text-button"
        aria-label="เปิดเมนู"
        aria-haspopup="dialog"
        aria-controls="content-panel"
        aria-expanded={activePanel === "menu"}
        data-panel="menu"
        onClick={() => onOpen("menu")}
      >
        <InterfaceIcon name="menu" />
      </button>
      <Navigation
        className="navigation"
        onOpen={onOpen}
        onNavigate={onNavigate}
        language={language}
      />
    </header>
  );
}
