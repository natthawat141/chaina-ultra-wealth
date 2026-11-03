import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import ApplicationLayout from "../features/applications/components/ApplicationLayout";
import ApplicationNotice from "../features/applications/components/ApplicationNotice";

const nextSteps = [
  {
    title: "รับใบสมัคร",
    description: "ข้อมูลพร้อมเข้าสู่ขั้นตอนตรวจสอบ",
    current: true,
  },
  {
    title: "ตรวจสอบและติดต่อกลับ",
    description: "ทีมงานแจ้งรายละเอียดของรุ่นและเงื่อนไข",
  },
  {
    title: "ยืนยันการเข้าร่วม",
    description: "ยืนยันสิทธิ์และดำเนินการตามขั้นตอนที่แจ้ง",
  },
];

export default function ApplicationPreviewPage() {
  const location = useLocation();
  const previewed = location.state?.previewed === true;
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = "หน้ารับใบสมัคร (ตัวอย่าง) — ChinThai Exclusive";
    window.scrollTo({ top: 0, behavior: "instant" });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <ApplicationLayout mode="receipt">
      <div className="application-receipt" data-complete={previewed}>
        {previewed && (
          <svg
            className="application-receipt-seal"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <circle className="receipt-seal-orbit" cx="50" cy="50" r="46" />
            <circle
              className="receipt-seal-ring"
              cx="50"
              cy="50"
              r="38"
              pathLength="1"
            />
            <path
              className="receipt-seal-check"
              d="m34 51 11 11 23-25"
              pathLength="1"
            />
          </svg>
        )}
        <h1 ref={titleRef} tabIndex={-1} className="application-title">
          {previewed ? "ได้รับใบสมัครของคุณแล้ว" : "ทดลองขั้นตอนการสมัคร"}
        </h1>
        <p className="application-receipt-message">
          {previewed
            ? "ขอบคุณที่สนใจเข้าร่วม ChinThai Exclusive"
            : "เริ่มจากการกรอกข้อมูล เพื่อทดลองขั้นตอนการสมัครและตรวจสอบข้อมูล"}
        </p>
        {previewed && (
          <p className="application-receipt-description">
            ทีมงานจะตรวจสอบข้อมูลและติดต่อกลับ
            เพื่อแจ้งรายละเอียดหลักสูตรและขั้นตอนการเข้าร่วม
          </p>
        )}

        <ApplicationNotice
          title="หน้าจอยืนยันตัวอย่าง"
          className="application-receipt-notice"
        >
          ยังไม่มีการส่งใบสมัคร บันทึกข้อมูล หรือแจ้งทีมงาน
        </ApplicationNotice>

        {previewed && (
          <>
            <div className="application-receipt-reference">
              <p>เลขอ้างอิงตัวอย่าง</p>
              <span lang="en">CT-DEMO-0001</span>
            </div>
            <section
              className="application-receipt-journey"
              aria-labelledby="receipt-next-title"
            >
              <h2 id="receipt-next-title" className="application-section-title">
                ขั้นตอนถัดไป
              </h2>
              <p className="application-hint">
                ลำดับการดำเนินการเมื่อเปิดรับสมัครจริง
              </p>
              <ol className="application-receipt-steps">
                {nextSteps.map((step, index) => (
                  <li key={step.title} data-current={step.current || undefined}>
                    <span className="receipt-step-marker" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}
        <div className="application-receipt-actions">
          <Link to={previewed ? "/" : "/apply"} className="application-primary">
            {previewed ? "กลับหน้าหลัก" : "เริ่มกรอกใบสมัคร"}
          </Link>
          {previewed && (
            <Link to="/apply" className="application-secondary">
              ทดลองกรอกใหม่
            </Link>
          )}
        </div>
      </div>
    </ApplicationLayout>
  );
}
