import InterfaceIcon from "./InterfaceIcon";

export default function ApplicationButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="enquire application-button"
      data-panel="enquire"
      onClick={onClick}
    >
      <svg
        className="application-button-frame"
        viewBox="0 0 180 50"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M90 .6H179.4V49.4H.6V.6H90"
          pathLength="100"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="application-button-label">{label}</span>
      <span className="application-button-arrow" aria-hidden="true">
        <span>
          <InterfaceIcon name="arrow-up-right" />
          <InterfaceIcon name="arrow-up-right" />
        </span>
      </span>
    </button>
  );
}
