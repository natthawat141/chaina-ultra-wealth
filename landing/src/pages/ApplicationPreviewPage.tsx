import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import ApplicationLayout from "../features/applications/components/ApplicationLayout";

export default function ApplicationPreviewPage() {
  const location = useLocation();
  const previewed = location.state?.previewed === true;
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = "ยืนยันข้อมูลใบสมัคร — ChinThai Exclusive";
    window.scrollTo({ top: 0, behavior: "instant" });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <ApplicationLayout mode="receipt">
      <div className="application-receipt">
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
          {previewed ? "ยืนยันข้อมูลเรียบร้อย" : "สมัครเข้าร่วมหลักสูตร"}
        </h1>
        <p className="application-receipt-message">
          {previewed
            ? "ใบสมัครยังไม่ได้ส่ง"
            : "กรอกข้อมูลแนะนำตัวและธุรกิจของคุณเพื่อเริ่มต้น"}
        </p>
        <div className="application-receipt-actions">
          <Link to={previewed ? "/" : "/apply"} className="application-primary">
            {previewed ? "กลับหน้าหลัก" : "เริ่มกรอกใบสมัคร"}
          </Link>
          {previewed && (
            <Link to="/apply" className="application-secondary">
              กรอกข้อมูลใหม่
            </Link>
          )}
        </div>
      </div>
    </ApplicationLayout>
  );
}
