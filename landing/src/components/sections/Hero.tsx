import type { PointerEventHandler, RefObject } from "react";
import type { Navigate } from "../../types";
import background from "../../../assets/images/hero-background.jpg";
import MotionControl from "../common/MotionControl";
import { COURSE_NAME } from "../common/CourseName";

export default function Hero({
  heroRef,
  paused,
  onPointerMove,
  onPointerLeave,
  onNavigate,
  onToggleMotion,
}: {
  heroRef: RefObject<HTMLElement | null>;
  paused: boolean;
  onPointerMove: PointerEventHandler<HTMLElement>;
  onPointerLeave: PointerEventHandler<HTMLElement>;
  onNavigate: Navigate;
  onToggleMotion: () => void;
}) {
  return (
    <section
      ref={heroRef}
      className={`hero relative min-h-[650px] h-svh isolate overflow-hidden max-[760px]:min-h-[600px] [@media(max-height:650px)_and_(min-width:761px)]:min-h-[560px]${paused ? " paused" : ""}`}
      id="hero"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="scene" aria-hidden="true">
        <img
          className="scene-image"
          src={background}
          alt=""
          fetchPriority="high"
          width="1672"
          height="941"
        />
      </div>
      <div className="veil" aria-hidden="true" />
      <section className="hero-copy" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-course-name" lang="en">
          {COURSE_NAME}
        </h1>
        <p className="hero-course-description">
          <span className="block">
            <span className="inline-block">
              หลักสูตร Networking สำหรับผู้บริหาร
            </span>{" "}
            <span className="inline-block">และเจ้าของธุรกิจจีน–ไทย</span>
          </span>
        </p>
        <div className="hero-actions flex flex-wrap justify-center gap-x-9 gap-y-3 mt-7 max-[760px]:gap-x-6 max-[760px]:mt-5">
          <button
            className="discover text-button"
            data-panel="programme"
            onClick={() => onNavigate("programme")}
          >
            รายละเอียดหลักสูตร
          </button>
          <a className="discover text-button" href="#admissions">
            ค่าเรียนและวิธีสมัคร
          </a>
        </div>
      </section>
      <div className="hero-bottom">
        <span className="bottom-mark" aria-hidden="true">
          TP
        </span>
        <MotionControl paused={paused} onToggle={onToggleMotion} />
      </div>
    </section>
  );
}
