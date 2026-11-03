import type { ReactNode } from "react";

export default function ApplicationNotice({
  title,
  children,
  variant = "info",
  id,
  className = "",
}: {
  title: string;
  children?: ReactNode;
  variant?: "info" | "error";
  id?: string;
  className?: string;
}) {
  return (
    <div
      id={id}
      className={`application-notice ${className}`}
      data-variant={variant}
      role={variant === "error" ? "alert" : "note"}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6m0 3v.1" />
      </svg>
      <div>
        <strong>{title}</strong>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
