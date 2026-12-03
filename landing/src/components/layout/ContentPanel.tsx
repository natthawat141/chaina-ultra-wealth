import type { MouseEvent } from "react";
import type { Language, Navigate, OpenPanel, PanelId } from "../../types";
import { useEffect, useRef, useState } from "react";
import monogram from "../../../assets/monogram.svg";
import Brand from "../common/Brand";
import InterfaceIcon from "../common/InterfaceIcon";
import Navigation from "./Navigation";
import LanguageNavigation from "./LanguageNavigation";
import { interfaceLabels } from "../../data/navigation";
import { panelContent } from "../../data/content";

export default function ContentPanel({
  activePanel,
  onOpen,
  onClose,
  onNavigate,
  language,
  brandHref,
}: {
  activePanel: PanelId | null;
  onOpen: OpenPanel;
  onClose: () => void;
  onNavigate?: Navigate;
  language: Language;
  brandHref?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const animationRef = useRef<Animation>(null);
  const [displayedPanel, setDisplayedPanel] = useState(activePanel);
  const panelIsDisplayed = Boolean(displayedPanel);
  const menu = displayedPanel === "menu";
  const languagePanel = displayedPanel === "language";
  const navigationPanel = menu || languagePanel;
  const content =
    displayedPanel && displayedPanel !== "language"
      ? panelContent[displayedPanel]
      : panelContent.programme;

  useEffect(() => {
    if (!panelIsDisplayed) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [panelIsDisplayed]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    animationRef.current?.cancel();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (activePanel) {
      setDisplayedPanel(activePanel);
      dialog.removeAttribute("data-closing");
      const opening = !dialog.open;
      if (opening) dialog.showModal();
      titleRef.current?.focus({ preventScroll: true });
      if (opening && !reduced) {
        const drawer = activePanel === "menu" || activePanel === "language";
        animationRef.current = dialog.animate(
          drawer
            ? [
                { opacity: 1, transform: "translateX(-100%)" },
                { opacity: 1, transform: "translateX(0)" },
              ]
            : [
                {
                  opacity: 0,
                  transform: "translateY(-20px)",
                  clipPath: "inset(0 0 12% 0)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                  clipPath: "inset(0 0 0 0)",
                },
              ],
          {
            duration: drawer ? 720 : 560,
            easing: "cubic-bezier(.22,.8,.25,1)",
          },
        );
      }
    } else if (dialog.open) {
      if (reduced) {
        dialog.close();
        setDisplayedPanel(null);
      } else {
        dialog.setAttribute("data-closing", "true");
        const drawer = dialog.classList.contains("navigation-open");
        const exit = dialog.animate(
          drawer
            ? [
                { opacity: 1, transform: "translateX(0)" },
                { opacity: 1, transform: "translateX(-100%)" },
              ]
            : [
                {
                  opacity: 1,
                  transform: "translateY(0)",
                  clipPath: "inset(0 0 0 0)",
                },
                {
                  opacity: 0,
                  transform: "translateY(-15px)",
                  clipPath: "inset(0 0 8% 0)",
                },
              ],
          {
            duration: 360,
            easing: "cubic-bezier(.4,0,.6,1)",
            fill: "forwards",
          },
        );
        animationRef.current = exit;
        exit.finished
          .then(() => {
            if (animationRef.current !== exit) return;
            dialog.close();
            setDisplayedPanel(null);
            exit.cancel();
            animationRef.current = null;
          })
          .catch(() => {});
      }
    }
    return () => animationRef.current?.cancel();
  }, [activePanel]);

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="content-panel"
      lang={language === "zh" ? "zh-Hans" : language}
      className={`panel${menu ? " menu-open" : ""}${navigationPanel ? " navigation-open" : ""}${languagePanel ? " language-nav" : ""}`}
      aria-labelledby="panel-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        setDisplayedPanel(null);
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {navigationPanel && (
        <div className="menu-masthead">
          <button
            className="menu-language utility-button text-button"
            aria-label={languagePanel ? "กลับไปเมนู" : "เลือกภาษา"}
            onClick={() => onOpen(languagePanel ? "menu" : "language")}
          >
            <span className={languagePanel ? "rotate-180" : undefined}>
              <InterfaceIcon name={languagePanel ? "chevron" : "globe"} />
            </span>
          </button>
          <Brand className="menu-brand" href={brandHref} onClick={onClose} />
        </div>
      )}
      <button
        className="panel-close utility-button text-button"
        aria-label="ปิด"
        onClick={onClose}
      >
        <InterfaceIcon name="close" />
      </button>
      {!navigationPanel && (
        <img
          className="panel-logo"
          src={monogram}
          alt=""
          width="45"
          height="47"
        />
      )}
      <h2
        id="panel-title"
        ref={titleRef}
        tabIndex={-1}
        className={
          menu
            ? "visually-hidden"
            : languagePanel
              ? "language-nav-title"
              : undefined
        }
      >
        {menu
          ? interfaceLabels[language].menu
          : languagePanel
            ? "เลือกภาษา"
            : content.title}
      </h2>
      {!navigationPanel && <p className="panel-copy">{content.text}</p>}
      {!navigationPanel && content.items && (
        <ul className="panel-details">
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {!navigationPanel && content.note && (
        <p className="panel-note">{content.note}</p>
      )}
      {menu && (
        <>
          <div className="menu-body">
            <Navigation
              className="panel-menu"
              mobile
              onOpen={onOpen}
              onNavigate={onNavigate}
              language={language}
            />
          </div>
          <LanguageNavigation compact />
        </>
      )}
      {languagePanel && <LanguageNavigation />}
    </dialog>
  );
}
