import { Link } from "react-router";
import ApplicationLayout from "../features/applications/components/ApplicationLayout";

export default function NotFoundPage() {
  return (
    <ApplicationLayout>
      <h1 className="application-title">ไม่พบหน้าที่ต้องการ</h1>
      <p className="my-6 text-sm leading-8">
        ลิงก์นี้อาจไม่ถูกต้อง คุณสามารถกลับไปดูหลักสูตรหรือเริ่มกรอกใบสมัครได้
      </p>
      <Link to="/" className="application-primary">
        กลับหน้าหลัก
      </Link>
    </ApplicationLayout>
  );
}
