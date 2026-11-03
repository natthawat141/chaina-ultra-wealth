export interface ApplicationDraft {
  fullName: string;
  company: string;
  position: string;
  email: string;
  phone: string;
  country: string;
  wechat: string;
  introduction: string;
}

export type ApplicationErrors = Partial<Record<keyof ApplicationDraft, string>>;

export const emptyApplication: ApplicationDraft = {
  fullName: "",
  company: "",
  position: "",
  email: "",
  phone: "",
  country: "",
  wechat: "",
  introduction: "",
};

export const applicationFields = [
  {
    name: "fullName",
    label: "ชื่อ–นามสกุล",
    autoComplete: "name",
    maxLength: 160,
  },
  {
    name: "company",
    label: "บริษัท / ชื่อธุรกิจ",
    autoComplete: "organization",
    maxLength: 160,
  },
  {
    name: "position",
    label: "ตำแหน่ง",
    autoComplete: "organization-title",
    maxLength: 100,
  },
  {
    name: "country",
    label: "ประเทศที่ดำเนินธุรกิจ",
    autoComplete: "country-name",
    maxLength: 100,
    optional: true,
  },
  {
    name: "email",
    label: "อีเมล",
    autoComplete: "email",
    type: "email",
    maxLength: 254,
  },
  {
    name: "phone",
    label: "หมายเลขโทรศัพท์",
    autoComplete: "tel",
    type: "tel",
    maxLength: 40,
    hint: "ระบุรหัสประเทศ เช่น +66 หรือ +86",
  },
  {
    name: "wechat",
    label: "WeChat ID",
    autoComplete: "off",
    maxLength: 100,
    optional: true,
  },
] as const;

export function validateApplication(data: ApplicationDraft): ApplicationErrors {
  const errors: ApplicationErrors = {};
  if (data.fullName.trim().length < 2)
    errors.fullName = "กรุณาระบุชื่อ–นามสกุล";
  if (data.company.trim().length < 2)
    errors.company = "กรุณาระบุบริษัทหรือชื่อธุรกิจ";
  if (!data.position.trim()) errors.position = "กรุณาระบุตำแหน่ง";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "กรุณาระบุอีเมลให้ถูกต้อง";
  if (
    !/^[+\d\s().-]+$/.test(data.phone) ||
    data.phone.replace(/\D/g, "").length < 7
  )
    errors.phone = "กรุณาระบุหมายเลขโทรศัพท์ให้ถูกต้อง";
  if (data.introduction.trim().length < 10)
    errors.introduction =
      "กรุณาแนะนำธุรกิจหรือสิ่งที่สนใจอย่างน้อย 10 ตัวอักษร";
  return errors;
}
