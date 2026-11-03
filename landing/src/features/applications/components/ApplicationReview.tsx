import type { ApplicationDraft } from "../model";
import { applicationFields } from "../model";
import ApplicationNotice from "./ApplicationNotice";

export default function ApplicationReview({
  data,
  consent,
  error,
  onConsent,
}: {
  data: ApplicationDraft;
  consent: boolean;
  error: boolean;
  onConsent: (value: boolean) => void;
}) {
  return (
    <>
      <h2 className="application-section-title">ตรวจสอบข้อมูลของคุณ</h2>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-wine/15 py-7 max-[600px]:grid-cols-1">
        {applicationFields.map((field) => (
          <div key={field.name} className="min-w-0">
            <dt className="text-xs text-wine/60">{field.label}</dt>
            <dd className="m-0 mt-2 break-words text-[15px] leading-7">
              {data[field.name] || "ไม่ได้ระบุ"}
            </dd>
          </div>
        ))}
        <div className="col-span-full">
          <dt className="text-xs text-wine/60">แนะนำธุรกิจและสิ่งที่สนใจ</dt>
          <dd className="m-0 mt-2 whitespace-pre-wrap break-words text-[15px] leading-7">
            {data.introduction}
          </dd>
        </div>
      </dl>
      <div className="mt-7">
        <label
          className="flex cursor-pointer items-start gap-3 text-sm leading-7"
          htmlFor="application-consent"
        >
          <input
            id="application-consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => onConsent(event.target.checked)}
            className="mt-1.5 size-5 shrink-0 accent-wine"
            aria-invalid={error}
            aria-describedby={`consent-description${error ? " consent-error" : ""}`}
          />
          <span>
            ยินยอมให้ทีมผู้จัดใช้ข้อมูลเพื่อประสานงานการสมัครและติดต่อกลับเกี่ยวกับหลักสูตร
          </span>
        </label>
        <p id="consent-description" className="application-hint ml-8 mt-2">
          ข้อความความยินยอมนี้เป็นตัวอย่างสำหรับตรวจแบบฟอร์ม
          ยังไม่มีการเก็บหรือส่งข้อมูล
        </p>
        {error && (
          <ApplicationNotice
            id="consent-error"
            variant="error"
            title="โปรดยืนยันก่อนดำเนินการ"
            className="mt-5"
          >
            กรุณาทำเครื่องหมายเพื่อทดลองขั้นตอนถัดไป
          </ApplicationNotice>
        )}
      </div>
    </>
  );
}
