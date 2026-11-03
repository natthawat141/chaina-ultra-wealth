import type { CSSProperties } from "react";

export default function ScrollEmphasis({
  phrases,
}: {
  phrases: readonly string[];
}) {
  return (
    <p
      className="scroll-emphasis"
      data-scroll-emphasis
      style={{ "--phrase-count": phrases.length } as CSSProperties}
    >
      {phrases.map((phrase, index) => (
        <span
          key={`${index}-${phrase}`}
          className="scroll-phrase"
          style={{ "--phrase-index": index } as CSSProperties}
        >
          {phrase}
        </span>
      ))}
    </p>
  );
}
