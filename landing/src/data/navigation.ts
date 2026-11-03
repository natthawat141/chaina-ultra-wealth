import type { NavigationId } from "../types";

export const navigation: { key: NavigationId; label: string }[] = [
  { key: "programme", label: "The programme" },
  { key: "experience", label: "Experiences" },
  { key: "approach", label: "Our approach" },
];

export const interfaceLabels = {
  th: {
    programme: "หลักสูตร",
    experience: "ประสบการณ์",
    approach: "ผู้ดูแลหลักสูตร",
    enquire: "สมัครเข้าร่วม",
    menu: "เมนู",
    language: "เลือกภาษา",
  },
  en: {
    programme: "The programme",
    experience: "Experiences",
    approach: "Our approach",
    enquire: "Enquire",
    menu: "Menu",
    language: "Select language",
  },
  zh: {
    programme: "课程介绍",
    experience: "课程体验",
    approach: "项目理念",
    enquire: "联系我们",
    menu: "菜单",
    language: "选择语言",
  },
};
