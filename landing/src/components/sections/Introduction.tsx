import type { SectionProps } from "../../types";
import ScrollEmphasis from "../common/ScrollEmphasis";
export default function Introduction({ onOpen }: SectionProps) {
  return (
    <section
      className="introduction bg-porcelain text-wine grid grid-cols-[1.1fr_1fr] gap-[7vw] items-center min-h-[620px] px-[9vw] pt-[110px] pb-[115px] max-[1100px]:grid-cols-1 max-[1100px]:gap-[32px] max-[760px]:min-h-0 max-[760px]:px-[27px] max-[760px]:pt-[75px] max-[760px]:pb-[85px] max-[760px]:gap-[28px]"
      id="programme"
      aria-labelledby="introduction-title"
    >
      <div className="introduction-title">
        <h2 id="introduction-title">
          หลักสูตรเชื่อมนักธุรกิจ
          <br />
          จีน–ไทย
        </h2>
      </div>
      <div className="introduction-copy">
        <ScrollEmphasis
          phrases={[
            "เข้าใจธุรกิจ",
            "และการลงทุน",
            "ในประเทศไทย ",
            "ผ่านการเรียนรู้",
            "จากผู้เกี่ยวข้องจริง ",
            "และสร้างความสัมพันธ์",
            "กับผู้บริหาร",
            "จีน–ไทย",
          ]}
        />
        <p>
          เรียน ดูงาน และสร้างเครือข่าย ร่วมกับมหาวิทยาลัยธรรมศาสตร์
          โดยทีมผู้จัดที่มีประสบการณ์จาก 2morrow Scaler และ BullMoon Exclusive
        </p>
        <button
          className="editorial-link text-button"
          onClick={() => onOpen("programme")}
        >
          รายละเอียดรูปแบบการเรียน
        </button>
      </div>
      <dl className="programme-facts col-span-full grid grid-cols-3 gap-[40px] m-0 pt-[30px] border-t border-wine/15 max-[1100px]:gap-[24px] max-[760px]:grid-cols-1 max-[760px]:gap-[22px] max-[760px]:pt-[27px]">
        <div>
          <dt>ผู้เข้าร่วม</dt>
          <dd>
            ผู้บริหารและเจ้าของธุรกิจจีน
            <br />
            พร้อมเครือข่ายผู้บริหารไทย
          </dd>
        </div>
        <div>
          <dt>โครงสร้างเบื้องต้น</dt>
          <dd>
            9 ครั้ง ในประมาณ 2 เดือน
            <br />
            เรียน ดูงาน และ Networking
          </dd>
        </div>
        <div>
          <dt>สถานที่ตามแผน</dt>
          <dd>
            ธรรมศาสตร์ ท่าพระจันทร์และรังสิต
            <br />
            โรงแรม และกิจกรรมต่างจังหวัด
          </dd>
        </div>
      </dl>
    </section>
  );
}
