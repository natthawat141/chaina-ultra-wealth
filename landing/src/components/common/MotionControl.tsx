export default function MotionControl({
  paused,
  onToggle,
}: {
  paused: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      className="motion-toggle text-button"
      aria-label={
        paused ? "เปิดเอฟเฟกต์การเคลื่อนไหว" : "หยุดเอฟเฟกต์การเคลื่อนไหว"
      }
      aria-pressed={paused}
      onClick={onToggle}
    >
      <svg className="pause-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 6v12M15 6v12" />
      </svg>
      <svg className="play-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m9 6 9 6-9 6Z" />
      </svg>
    </button>
  );
}
