import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import ApplicationLayout from "../features/applications/components/ApplicationLayout";
import ApplicationFields from "../features/applications/components/ApplicationFields";
import ApplicationReview from "../features/applications/components/ApplicationReview";
import ApplicationNotice from "../features/applications/components/ApplicationNotice";
import EntryIntro from "../components/intro/EntryIntro";
import useEntryIntro from "../hooks/useEntryIntro";
import monogram from "../../assets/monogram.svg";
import {
  emptyApplication,
  validateApplication,
} from "../features/applications/model";
import type {
  ApplicationDraft,
  ApplicationErrors,
} from "../features/applications/model";

export default function ApplicationPage() {
  const navigate = useNavigate();
  const [introVisible, setIntroVisible] = useEntryIntro();
  const [data, setData] = useState<ApplicationDraft>({ ...emptyApplication });
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = "สมัครเข้าร่วม — ChinThai Exclusive";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!introVisible) titleRef.current?.focus({ preventScroll: true });
  }, [introVisible]);

  function moveTo(nextStep: 1 | 2) {
    setStep(nextStep);
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function updateField(name: keyof ApplicationDraft, value: string) {
    setData((current) => ({ ...current, [name]: value }));
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      const nextErrors = validateApplication(data);
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
        return;
      }
      moveTo(2);
      return;
    }
    if (!consent) {
      setConsentError(true);
      document.getElementById("application-consent")?.focus();
      return;
    }
    // Mockup only: no API call, storage, email or actual application is created.
    navigate("/apply/preview", { state: { previewed: true } });
  }

  return (
    <>
      {introVisible && (
        <EntryIntro purpose="application" onComplete={setIntroVisible} />
      )}
      <ApplicationLayout inert={introVisible}>
        <div className="application-document-heading flex items-start justify-between gap-5">
          <div>
            <h1 ref={titleRef} tabIndex={-1} className="application-title">
              สมัครเข้าร่วมหลักสูตร
            </h1>
            <p className="mt-3 mb-0 text-[14px] leading-7 text-wine/75">
              แนะนำตัวและธุรกิจของคุณสำหรับ{" "}
              <span lang="en">ChinThai Exclusive</span>
            </p>
          </div>
          <img
            className="application-document-seal"
            src={monogram}
            width="48"
            height="50"
            alt=""
          />
        </div>
        <p className="min-[1001px]:hidden mb-6 text-sm leading-7">
          ค่าหลักสูตรตามร่าง{" "}
          <strong className="font-medium">300,000 THB</strong> ต่อท่าน
        </p>
        <ApplicationNotice
          title="แบบฟอร์มตัวอย่าง"
          className="application-mock-note"
        >
          ใช้ทดลองขั้นตอนเท่านั้น ไม่มีการส่งหรือบันทึกข้อมูล
          กรุณาใช้ข้อมูลสมมติ
        </ApplicationNotice>
        <ol
          className="application-progress my-8 grid grid-cols-2 gap-5"
          aria-label="ขั้นตอนการสมัคร"
        >
          <li
            aria-current={step === 1 ? "step" : undefined}
            data-active={step === 1}
          >
            <span aria-hidden="true">01</span> ข้อมูลผู้สมัคร
          </li>
          <li
            aria-current={step === 2 ? "step" : undefined}
            data-active={step === 2}
          >
            <span aria-hidden="true">02</span> ตรวจสอบและส่ง
          </li>
        </ol>
        <form noValidate onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              <p className="mb-6 text-xs leading-6 text-wine/60">
                กรอกทุกช่อง ยกเว้นช่องที่ระบุว่าไม่บังคับ
              </p>
              {Object.values(errors).some(Boolean) && (
                <ApplicationNotice
                  variant="error"
                  title="กรุณาตรวจสอบข้อมูล"
                  className="mb-6"
                >
                  ข้อมูลบางช่องยังไม่ครบหรือรูปแบบไม่ถูกต้อง
                  ตรวจสอบช่องที่ระบุด้านล่างแล้วลองอีกครั้ง
                </ApplicationNotice>
              )}
              <ApplicationFields
                data={data}
                errors={errors}
                onChange={updateField}
              />
            </>
          ) : (
            <ApplicationReview
              data={data}
              consent={consent}
              error={consentError}
              onConsent={(value) => {
                setConsent(value);
                setConsentError(false);
              }}
            />
          )}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-wine/15 pt-7">
            {step === 2 ? (
              <button
                type="button"
                className="application-secondary"
                onClick={() => moveTo(1)}
              >
                กลับไปแก้ไข
              </button>
            ) : (
              <span className="text-xs leading-6 text-wine/60">
                ไม่มีการชำระเงินในขั้นตอนนี้
              </span>
            )}
            <button type="submit" className="application-primary ml-auto">
              {step === 1 ? "ตรวจสอบข้อมูล" : "จำลองการส่งใบสมัคร"}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </ApplicationLayout>
    </>
  );
}
