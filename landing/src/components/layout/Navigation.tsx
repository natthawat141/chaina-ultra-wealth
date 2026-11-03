import type { Language, Navigate, OpenPanel, NavigationId } from "../../types";
import InterfaceIcon from "../common/InterfaceIcon";
import { navigation, interfaceLabels } from "../../data/navigation";

export default function Navigation({
  onOpen,
  className,
  mobile = false,
  language = "th",
  onNavigate,
}: {
  onOpen: OpenPanel;
  className: string;
  mobile?: boolean;
  language?: Language;
  onNavigate?: Navigate;
}) {
  const items: { key: NavigationId; label: string }[] = mobile
    ? [...navigation, { key: "enquire", label: "Enquire" }]
    : navigation;

  return (
    <nav
      className={className}
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
    >
      {items.map(({ key, label }) => (
        <button
          key={key}
          className="text-button"
          data-panel={key}
          onClick={() => (onNavigate ? onNavigate(key) : onOpen(key))}
        >
          <span lang={language === "zh" ? "zh-Hans" : language}>
            {interfaceLabels[language][key] ?? label}
          </span>
          {mobile && <InterfaceIcon name="chevron" />}
        </button>
      ))}
    </nav>
  );
}
