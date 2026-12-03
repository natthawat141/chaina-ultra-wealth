import type { ApplicationDraft } from "../model";
import { applicationFields } from "../model";

export default function ApplicationReview({
  data,
  confirmed,
  error,
  onConfirm,
}: {
  data: ApplicationDraft;
  confirmed: boolean;
  error: boolean;
  onConfirm: (value: boolean) => void;
}) {
  return (
    <>
      <h2 className="application-section-title">ตรวจสอบข้อมูลของคุณ</h2>
      <dl className="application-review-details grid grid-cols-2 gap-x-6 gap-y-5 py-5 max-[600px]:gap-y-4">
        {applicationFields.map((field) => (
          <div key={field.name} className="min-w-0">
            <dt className="application-hint">{field.label}</dt>
            <dd className="m-0 mt-2 break-words text-[15px] leading-7">
              {data[field.name] || "ไม่ได้ระบุ"}
            </dd>
          </div>
        ))}
        <div className="col-span-full">
          <dt className="application-hint">แนะนำธุรกิจและสิ่งที่สนใจ</dt>
          <dd className="m-0 mt-2 whitespace-pre-wrap break-words text-[15px] leading-7">
            {data.introduction}
          </dd>
        </div>
      </dl>
      <div className="mt-7">
        <label
          className="flex cursor-pointer items-start gap-3 text-sm leading-7"
          htmlFor="application-confirmation"
        >
          <input
            id="application-confirmation"
            type="checkbox"
            checked={confirmed}
            onChange={(event) => onConfirm(event.target.checked)}
            className="mt-1.5 size-5 shrink-0 accent-wine"
            aria-invalid={error}
            aria-describedby={error ? "confirmation-error" : undefined}
          />
          <span>ฉันตรวจสอบแล้วว่าข้อมูลข้างต้นถูกต้อง</span>
        </label>
        {error && (
          <p id="confirmation-error" className="application-error" role="alert">
            กรุณาทำเครื่องหมายเพื่อยืนยันว่าข้อมูลถูกต้อง
          </p>
        )}
        <p className="application-hint">ขั้นตอนนี้จะยังไม่ส่งใบสมัคร</p>
      </div>
    </>
  );
}
