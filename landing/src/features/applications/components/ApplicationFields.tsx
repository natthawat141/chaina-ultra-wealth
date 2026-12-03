import type { ApplicationDraft, ApplicationErrors } from "../model";
import { applicationFields } from "../model";

const fieldGroups = [
  { title: "ข้อมูลผู้สมัครและธุรกิจ", fields: applicationFields.slice(0, 4) },
  { title: "ช่องทางติดต่อ", fields: applicationFields.slice(4) },
];

export default function ApplicationFields({
  data,
  errors,
  onChange,
}: {
  data: ApplicationDraft;
  errors: ApplicationErrors;
  onChange: (name: keyof ApplicationDraft, value: string) => void;
}) {
  return (
    <div className="application-fields grid gap-8">
      {fieldGroups.map((group) => (
        <fieldset key={group.title} className="application-fieldset">
          <legend className="application-section-title">{group.title}</legend>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 max-[600px]:grid-cols-1">
            {group.fields.map((field) => {
              const optional = "optional" in field && field.optional;
              const hint = "hint" in field ? field.hint : undefined;
              return (
                <div key={field.name}>
                  <label htmlFor={field.name} className="application-label">
                    {field.label}
                    {optional && (
                      <span className="application-hint ml-2 font-normal">
                        ไม่บังคับ
                      </span>
                    )}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={"type" in field ? field.type : "text"}
                    autoComplete={field.autoComplete}
                    maxLength={field.maxLength}
                    required={!optional}
                    value={data[field.name]}
                    onChange={(event) =>
                      onChange(field.name, event.target.value)
                    }
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={
                      errors[field.name]
                        ? `${field.name}-error`
                        : hint
                          ? `${field.name}-hint`
                          : undefined
                    }
                    className="application-input"
                  />
                  {hint && (
                    <p id={`${field.name}-hint`} className="application-hint">
                      {hint}
                    </p>
                  )}
                  {errors[field.name] && (
                    <p id={`${field.name}-error`} className="application-error">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="application-introduction">
        <label
          htmlFor="introduction"
          className="application-section-title block"
        >
          แนะนำธุรกิจและสิ่งที่คุณสนใจ
        </label>
        <p id="introduction-hint" className="application-hint mb-3">
          เล่าประเภทธุรกิจของคุณ
          และสิ่งที่อยากเรียนรู้หรือเชื่อมโยงในประเทศไทยสั้น ๆ
        </p>
        <textarea
          id="introduction"
          name="introduction"
          rows={4}
          required
          minLength={10}
          maxLength={1200}
          value={data.introduction}
          onChange={(event) => onChange("introduction", event.target.value)}
          className="application-input resize-y"
          aria-invalid={Boolean(errors.introduction)}
          aria-describedby={`introduction-hint${errors.introduction ? " introduction-error" : ""}`}
        />
        <div className="mt-1 flex justify-between gap-4">
          <p id="introduction-error" className="application-error">
            {errors.introduction}
          </p>
          <span className="application-hint shrink-0">
            {data.introduction.length}/1,200
          </span>
        </div>
      </div>
    </div>
  );
}
