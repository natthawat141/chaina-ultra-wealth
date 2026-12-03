import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import Brand from "../../../components/common/Brand";
import { COURSE_NAME } from "../../../components/common/CourseName";
import InterfaceIcon from "../../../components/common/InterfaceIcon";
import ContentPanel from "../../../components/layout/ContentPanel";
import type { PanelId } from "../../../types";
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
  const [activePanel, setActivePanel] = useState<PanelId | null>(null);

  function openPanel(panel: PanelId) {
    if (panel === "enquire") {
      setActivePanel(null);
      return;
    }
    setActivePanel(panel === "approach" ? "team" : panel);
  }

  return (
    <div
      className="application-page min-h-svh"
      lang="th"
      inert={inert}
      data-mode={mode}
      data-ready={!inert}
    >
      <header className="application-header relative flex items-center justify-center px-6 py-4 max-[760px]:py-3">
        <Link
          to="/"
          className="application-back inline-flex items-center no-underline"
        >
          <span aria-hidden="true">←</span>
          <span className="max-[760px]:sr-only">กลับหน้าหลัก</span>
        </Link>
        <Brand className="application-brand" href="/" />
        {mode === "form" && (
          <button
            type="button"
            className="application-menu-toggle utility-button text-button"
            aria-label="เปิดเมนู"
            aria-haspopup="dialog"
            aria-controls="content-panel"
            aria-expanded={activePanel !== null}
            onClick={() => openPanel("menu")}
          >
            <InterfaceIcon name="menu" />
          </button>
        )}
      </header>
      <main
        className={
          mode === "receipt"
            ? "mx-auto max-w-[760px] px-10 py-16 max-[600px]:px-5 max-[600px]:py-10"
            : "mx-auto grid max-w-[1136px] grid-cols-[minmax(0,1fr)_276px] items-start gap-12 px-10 py-12 max-[1000px]:grid-cols-1 max-[1000px]:max-w-[820px] max-[1000px]:px-[clamp(24px,8vw,40px)] max-[600px]:py-7"
        }
      >
        <div className="application-document min-w-0">{children}</div>
        {mode === "form" && (
          <aside className="application-aside relative overflow-hidden pl-8 py-2 max-[1000px]:hidden">
            <img
              src={ornament}
              className="application-aside-ornament absolute -right-36 -top-36 w-[320px] max-w-none pointer-events-none"
              alt=""
            />
            <h2 className="application-course-name relative" lang="en">
              {COURSE_NAME}
            </h2>
            <p className="relative mt-4 mb-7 text-sm leading-7">
              หลักสูตรสำหรับผู้บริหารและเจ้าของธุรกิจจีน–ไทย พร้อมการเรียนรู้
              ดูงาน และสร้างเครือข่าย
            </p>
            <dl className="relative space-y-5 text-sm leading-7">
              <div>
                <dt className="application-hint">รูปแบบเบื้องต้น</dt>
                <dd className="m-0 mt-1">9 ครั้ง ประมาณ 2 เดือน</dd>
              </div>
              <div>
                <dt className="application-hint">หลังการสมัคร</dt>
                <dd className="m-0 mt-1">
                  ทีมงานติดต่อกลับเพื่อแจ้งรายละเอียดของรุ่นและขั้นตอนยืนยันสิทธิ์
                </dd>
              </div>
            </dl>
          </aside>
        )}
      </main>
      <footer className="application-footer mx-auto max-w-[1056px] px-5 py-5 text-center text-xs leading-6">
        <span lang="en">ChinThai Exclusive</span>
      </footer>
      {mode === "form" && (
        <ContentPanel
          activePanel={activePanel}
          onOpen={openPanel}
          onClose={() => setActivePanel(null)}
          language="th"
          brandHref="/"
        />
      )}
    </div>
  );
}
