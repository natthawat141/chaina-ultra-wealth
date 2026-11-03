import { Link } from "react-router";

export default function Admissions() {
  return (
    <section
      className="admissions-section grid grid-cols-2 gap-[8vw] px-[7vw] pt-[95px] pb-[105px] bg-porcelain text-wine max-[1100px]:gap-[5vw] max-[760px]:grid-cols-1 max-[760px]:gap-[37px] max-[760px]:px-[25px] max-[760px]:pt-[65px] max-[760px]:pb-[70px]"
      id="admissions"
      aria-labelledby="admissions-title"
    >
      <div className="admissions-summary">
        <h2 id="admissions-title">ค่าเรียนและวิธีสมัคร</h2>
        <p>
          เหมาะกับผู้บริหารและเจ้าของธุรกิจจีนที่ต้องการทำธุรกิจในไทย
          รวมถึงผู้บริหารไทยที่สนใจเชื่อมความสัมพันธ์และแลกเปลี่ยนโอกาสกับนักธุรกิจจีน
        </p>
        <p className="course-fee">
          ค่าหลักสูตร
          <strong>
            300,000 THB<span>ต่อท่าน</span>
          </strong>
        </p>
        <p className="admissions-note">
          ข้อมูลร่างสำหรับการนำเสนอ ราคา รายการที่รวม ภาษี
          และกำหนดการรอการยืนยันจากผู้จัด
        </p>
        <Link
          to="/apply"
          className="application-link inline-flex items-center gap-3 mt-6 border border-wine/40 px-6 py-3 text-wine no-underline hover:bg-wine/5"
        >
          กรอกใบสมัคร
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <ol className="admissions-steps">
        <li>
          <h3>แนะนำตัวและธุรกิจของคุณ</h3>
          <p>
            ส่งชื่อ บริษัท และข้อมูลแนะนำตัวสั้น ๆ
            เพื่อให้ทีมงานรู้จักบริบทของผู้สนใจ
          </p>
        </li>
        <li>
          <h3>รับรายละเอียดของรุ่น</h3>
          <p>
            ทีมงานตรวจสอบข้อมูลเบื้องต้น และแจ้งรูปแบบการเรียน กำหนดการ
            ค่าใช้จ่าย และเงื่อนไข
          </p>
        </li>
        <li>
          <h3>ยืนยันสิทธิ์เข้าร่วม</h3>
          <p>ยืนยันการเข้าร่วมตามเงื่อนไขและลำดับการชำระค่าหลักสูตร</p>
        </li>
      </ol>
    </section>
  );
}
