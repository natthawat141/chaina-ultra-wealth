import type { ReactNode } from "react";
import { Link } from "react-router";
import Brand from "../../../components/common/Brand";
import { COURSE_NAME } from "../../../components/common/CourseName";
import ornament from "../../../../assets/ornaments/woven-ornament.svg";

export default function ApplicationLayout({
  children,
  inert = false,
  mode = "form",
}: {
  children: ReactNode;
  inert?: boolean;
  mode?: "form" | "receipt";
}) {
  return (
    <div
      className="application-page min-h-svh bg-porcelain text-wine"
      lang="th"
      inert={inert}
      data-ready={!inert}
    >
      <header className="application-header relative flex items-center justify-center bg-wine text-porcelain px-6 py-6 max-[600px]:py-5">
        <Link
          to="/"
          className="application-back inline-flex items-center no-underline"
        >
          กลับหน้าหลัก
        </Link>
        <Brand className="application-brand" href="/" />
      </header>
      <main
        className={
          mode === "receipt"
            ? "application-receipt-main mx-auto max-w-[1040px] px-10 py-14 max-[600px]:px-4 max-[600px]:py-6"
            : "mx-auto grid max-w-[1320px] grid-cols-[0.65fr_1.4fr] gap-10 px-10 py-14 max-[1000px]:grid-cols-1 max-[1000px]:max-w-[820px] max-[1000px]:px-7 max-[600px]:px-4 max-[600px]:py-6"
        }
      >
        {mode === "form" && (
          <aside className="application-aside relative self-start overflow-hidden bg-wine text-porcelain px-8 py-10 max-[1000px]:hidden">
            <img
              src={ornament}
              className="absolute -left-44 -top-40 w-[500px] max-w-none opacity-[0.09] pointer-events-none"
              alt=""
            />
            <h2 className="application-course-name relative" lang="en">
              {COURSE_NAME}
            </h2>
            <p className="relative mt-5 mb-10 text-[15px] leading-8">
              หลักสูตร Networking สำหรับผู้บริหารและเจ้าของธุรกิจจีน–ไทย
              ผสานการเรียนรู้ การดูงาน และความสัมพันธ์ที่ต่อยอดได้
            </p>
            <dl className="relative space-y-6 text-sm leading-7">
              <div>
                <dt className="text-porcelain/65">ค่าหลักสูตรตามร่าง</dt>
                <dd className="m-0 mt-1 text-[26px]">
                  300,000 THB <span className="text-sm">ต่อท่าน</span>
                </dd>
              </div>
              <div>
                <dt className="text-porcelain/65">รูปแบบเบื้องต้น</dt>
                <dd className="m-0 mt-1">9 ครั้ง ประมาณ 2 เดือน</dd>
              </div>
              <div>
                <dt className="text-porcelain/65">หลังการสมัคร</dt>
                <dd className="m-0 mt-1">
                  ทีมงานติดต่อกลับเพื่อแจ้งรายละเอียดของรุ่นและขั้นตอนยืนยันสิทธิ์
                </dd>
              </div>
            </dl>
            <p className="relative mt-10 border-t border-porcelain/20 pt-6 text-xs leading-6 text-porcelain/65">
              การส่งใบสมัครยังไม่ใช่การยืนยันสิทธิ์เข้าร่วม
              และไม่มีการชำระเงินในขั้นตอนนี้
            </p>
          </aside>
        )}
        <div className="application-document min-w-0">{children}</div>
      </main>
      <footer className="mx-auto max-w-[1160px] border-t border-wine/15 px-5 py-6 text-center text-xs leading-6 text-wine/60">
        ChinThai Exclusive · เว็บไซต์ร่างสำหรับตรวจแบบและขั้นตอนการสมัคร
      </footer>
    </div>
  );
}
