export default function InterfaceIcon({
  name,
}: {
  name: "globe" | "menu" | "close" | "chevron" | "check" | "arrow-up-right";
}) {
  const paths = {
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M5 19 19 5" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    check: <path d="m5 12 4 4L19 6" />,
    "arrow-up-right": <path d="M5 19 19 5M6 5h13v13" />,
  };
  return (
    <svg className="interface-icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
