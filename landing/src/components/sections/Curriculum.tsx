import { curriculum } from "../../data/content";
import LearningOrganisations from "./LearningOrganisations";

export default function Curriculum() {
  return (
    <section
      id="curriculum"
      className="curriculum-section relative isolate overflow-hidden bg-wine text-porcelain px-[7vw] pt-[95px] pb-[100px] max-[760px]:px-[25px] max-[760px]:pt-[65px] max-[760px]:pb-[70px]"
      aria-labelledby="curriculum-title"
    >
      <div className="curriculum-heading grid grid-cols-2 gap-x-[8vw] items-start max-[1100px]:grid-cols-1 max-[1100px]:gap-[25px] max-[760px]:gap-[24px]">
        <h2 id="curriculum-title">เรียนอะไร และได้ทำอะไรบ้าง</h2>
        <p>
          เชื่อมความรู้เรื่องธุรกิจไทย
          กับมุมมองจากองค์กรสำคัญและเครือข่ายผู้บริหาร
        </p>
      </div>
      <LearningOrganisations />
      <div className="curriculum-grid grid grid-cols-2 gap-x-[8vw] gap-y-[42px] mt-[54px] max-[760px]:grid-cols-1 max-[760px]:gap-[28px] max-[760px]:mt-[35px]">
        {curriculum.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
