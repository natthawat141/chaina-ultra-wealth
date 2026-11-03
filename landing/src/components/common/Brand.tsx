import type { MouseEventHandler } from "react";
import monogram from "../../../assets/monogram.svg";
import CourseName, { COURSE_NAME } from "./CourseName";

export default function Brand({
  className = "brand",
  onClick,
  href = "#hero",
}: {
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  href?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      aria-label={`${COURSE_NAME} home`}
      onClick={onClick}
    >
      <img src={monogram} width="58" height="60" alt="" />
      <span lang="en">
        <CourseName />
      </span>
    </a>
  );
}
