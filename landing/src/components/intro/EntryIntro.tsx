import { useEffect, useState } from "react";
import monogram from "../../../assets/monogram.svg";
import ornament from "../../../assets/ornaments/woven-ornament.svg";
import background from "../../../assets/images/hero-background.jpg";
import CourseName, { COURSE_NAME } from "../common/CourseName";

export default function EntryIntro({
  onComplete,
  purpose = "website",
}: {
  onComplete: (visible: boolean) => void;
  purpose?: "website" | "application";
}) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (delay: number) =>
      new Promise<void>((resolve) => timers.push(setTimeout(resolve, delay)));
    const image = new Image();
    image.src = background;
    const ready = Promise.allSettled([
      purpose === "website" ? image.decode() : Promise.resolve(),
      document.fonts.load("400 40px Privé"),
    ]);
    Promise.all([wait(1500), Promise.race([ready, wait(3500)])]).then(() => {
      if (!cancelled) setLeaving(true);
    });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [purpose]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => onComplete(false), 950);
    return () => clearTimeout(timer);
  }, [leaving, onComplete]);

  return (
    <div className={`entry-intro${leaving ? " is-leaving" : ""}`}>
      <div className="intro-leaf intro-leaf-left" aria-hidden="true">
        <img src={ornament} alt="" />
      </div>
      <div className="intro-leaf intro-leaf-right" aria-hidden="true">
        <img src={ornament} alt="" />
      </div>
      <div
        className="intro-signature"
        role="status"
        aria-label={`กำลังเปิด${purpose === "application" ? "ใบสมัคร " : " "}${COURSE_NAME}`}
      >
        <img
          className="intro-monogram"
          src={monogram}
          width="84"
          height="87"
          alt=""
        />
        <span className="intro-wordmark" lang="en">
          <CourseName />
        </span>
        <span className="intro-rule" aria-hidden="true" />
        {purpose === "application" && (
          <span className="intro-context">ใบสมัครเข้าร่วมหลักสูตร</span>
        )}
      </div>
    </div>
  );
}
