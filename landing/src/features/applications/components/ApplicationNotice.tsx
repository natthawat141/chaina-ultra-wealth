export default function ApplicationNotice({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <div className={`application-notice ${className}`} role="alert">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6m0 3v.1" />
      </svg>
      <span>{title}</span>
    </div>
  );
}
