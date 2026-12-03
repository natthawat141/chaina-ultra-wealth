import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import ApplicationLayout from "../features/applications/components/ApplicationLayout";
import ApplicationFields from "../features/applications/components/ApplicationFields";
import ApplicationReview from "../features/applications/components/ApplicationReview";
import ApplicationNotice from "../features/applications/components/ApplicationNotice";
import EntryIntro from "../components/intro/EntryIntro";
import useEntryIntro from "../hooks/useEntryIntro";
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
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationError, setConfirmationError] = useState(false);
  const [showSubmitSeal, setShowSubmitSeal] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = "สมัครเข้าร่วม — ChinThai Exclusive";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!introVisible) titleRef.current?.focus({ preventScroll: true });
  }, [introVisible]);

  useEffect(() => {
    if (!showSubmitSeal) return;

    const timeout = window.setTimeout(() => {
      navigate("/apply/preview", { state: { previewed: true } });
    }, 620);
    return () => window.clearTimeout(timeout);
  }, [navigate, showSubmitSeal]);

  function moveTo(nextStep: 1 | 2) {
    setStep(nextStep);
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function updateField(name: keyof ApplicationDraft, value: string) {
    setData((current) => ({ ...current, [name]: value }));
    setConfirmed(false);
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (showSubmitSeal) return;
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
    if (!confirmed) {
      setConfirmationError(true);
      document.getElementById("application-confirmation")?.focus();
      return;
    }
    // Confirmation is local until the application endpoint is connected.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate("/apply/preview", { state: { previewed: true } });
      return;
    }
    setShowSubmitSeal(true);
  }

  return (
    <>
      {introVisible && (
        <EntryIntro purpose="application" onComplete={setIntroVisible} />
      )}
      <ApplicationLayout inert={introVisible}>
        <h1 ref={titleRef} tabIndex={-1} className="application-title">
          สมัครเข้าร่วมหลักสูตร
        </h1>
        <ol
          className="application-progress mt-4 mb-7 flex flex-wrap gap-x-6 gap-y-1"
          aria-label="ขั้นตอนการสมัคร"
        >
          <li aria-current={step === 1 ? "step" : undefined}>
            <span aria-hidden="true">1</span> ข้อมูลผู้สมัคร
          </li>
          <li aria-current={step === 2 ? "step" : undefined}>
            <span aria-hidden="true">2</span> ตรวจสอบและยืนยัน
          </li>
        </ol>
        <form noValidate onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              {Object.values(errors).some(Boolean) && (
                <ApplicationNotice
                  title="กรุณาแก้ไขข้อมูลในช่องที่ระบุด้านล่าง"
                  className="mb-5"
                />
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
              confirmed={confirmed}
              error={confirmationError}
              onConfirm={(value) => {
                setConfirmed(value);
                setConfirmationError(false);
              }}
            />
          )}
          <div className="application-form-actions mt-7 flex flex-wrap items-center gap-4">
            {step === 2 && (
              <button
                type="button"
                className="application-secondary"
                disabled={showSubmitSeal}
                onClick={() => moveTo(1)}
              >
                กลับไปแก้ไข
              </button>
            )}
            <button
              type="submit"
              className="application-primary application-submit ml-auto"
              aria-disabled={showSubmitSeal || undefined}
              data-sealing={showSubmitSeal}
            >
              <span className="application-submit-label">
                {step === 1 ? "ตรวจสอบข้อมูล" : "ยืนยันข้อมูล"}
                <span aria-hidden="true">→</span>
              </span>
              {showSubmitSeal && (
                <span className="application-submit-seal" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="sr-only" role="status">
            {showSubmitSeal && "กำลังยืนยันข้อมูล"}
          </p>
        </form>
      </ApplicationLayout>
    </>
  );
}
