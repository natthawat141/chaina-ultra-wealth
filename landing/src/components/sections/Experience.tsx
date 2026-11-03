import type { SectionProps } from "../../types";
import background from "../../../assets/images/hero-background.jpg";
import identityStudy from "../../../assets/images/identity-study.webp";

export default function Experience({ onOpen }: SectionProps) {
  return (
    <section
      className="image-panels grid grid-cols-[1.25fr_1fr] gap-[10px] p-[10px] bg-porcelain max-[760px]:grid-cols-1 max-[760px]:gap-[8px] max-[760px]:p-[8px]"
      id="experience"
      aria-label="ประสบการณ์ระหว่างหลักสูตร"
    >
      <article
        className="image-panel place-panel relative isolate overflow-hidden min-h-[710px] h-[85svh] max-h-[1000px] flex items-end justify-center text-center px-[30px] py-[55px] text-porcelain max-[760px]:min-h-[540px] max-[760px]:h-[75svh] max-[760px]:px-[23px] max-[760px]:py-[40px]"
        aria-labelledby="place-title"
      >
        <div className="panel-photo" aria-hidden="true">
          <img
            data-scroll-image
            src={background}
            alt=""
            loading="lazy"
            width="1672"
            height="941"
          />
        </div>
        <div className="image-panel-copy">
          <h2 id="place-title">
            จากห้องเรียน
            <br />
            สู่การเรียนรู้จากองค์กร
          </h2>
          <p className="experience-description">
            เชื่อมบทเรียนกับการดูงานและการแลกเปลี่ยนกับผู้เกี่ยวข้องในแต่ละหัวข้อ
          </p>
          <button
            className="editorial-link text-button"
            onClick={() => onOpen("experience")}
          >
            การเรียนรู้และการดูงาน
          </button>
        </div>
      </article>
      <article
        className="image-panel folio-panel relative isolate overflow-hidden min-h-[710px] h-[85svh] max-h-[1000px] flex items-end justify-center text-center px-[30px] py-[55px] text-porcelain max-[760px]:min-h-[540px] max-[760px]:h-[75svh] max-[760px]:px-[23px] max-[760px]:py-[40px]"
        aria-labelledby="folio-title"
      >
        <div className="panel-photo" aria-hidden="true">
          <div
            className="folio-crop"
            data-scroll-image
            style={{ backgroundImage: `url(${identityStudy})` }}
          />
        </div>
        <div className="image-panel-copy">
          <h2 id="folio-title">
            สร้างความสัมพันธ์
            <br />
            ระหว่างเจ้าของธุรกิจ
          </h2>
          <p className="experience-description">
            สร้างโอกาสในการแลกเปลี่ยนและทำความรู้จักกัน ผ่านกิจกรรม Networking
            และ Business Trip
          </p>
          <button
            className="editorial-link text-button"
            onClick={() => onOpen("approach")}
          >
            แนวทางของหลักสูตร
          </button>
        </div>
      </article>
    </section>
  );
}
