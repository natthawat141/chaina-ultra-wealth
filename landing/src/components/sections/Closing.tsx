import type { SectionProps } from "../../types";
import monogram from "../../../assets/monogram.svg";
import { COURSE_NAME } from "../common/CourseName";

export default function Closing({ onOpen }: SectionProps) {
  return (
    <div className="closing-surface" id="apply-invitation">
      <section
        className="closing-section text-porcelain text-center min-h-[500px] flex flex-col items-center justify-center px-[30px] pt-[100px] pb-[90px] max-[760px]:min-h-[440px] max-[760px]:px-[25px] max-[760px]:py-[80px]"
        aria-labelledby="closing-title"
      >
        <img src={monogram} width="60" height="62" alt="" />
        <h2 id="closing-title">
          ก้าวต่อไปของธุรกิจคุณ
          <br />
          เริ่มจากความเข้าใจและเครือข่าย
        </h2>
        <p className="closing-copy">
          ดูรายละเอียดสำหรับผู้ที่สนใจเข้าร่วมหลักสูตรเครือข่ายผู้บริหารจีน–ไทย
        </p>
        <button
          className="editorial-link text-button"
          onClick={() => onOpen("enquire")}
        >
          สมัครเข้าร่วมหลักสูตร
        </button>
      </section>
      <footer className="page-footer">
        <a href="#hero" lang="en">
          {COURSE_NAME}
        </a>
        <button
          className="text-button back-to-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
        >
          กลับด้านบน
        </button>
      </footer>
    </div>
  );
}
