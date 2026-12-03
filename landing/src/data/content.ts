import type { Director, PanelDetails, PanelId } from "../types";
import group from "../../assets/past-programmes/01-scaler-group.webp";
import talk from "../../assets/past-programmes/02-scaler-directors-talk.webp";
import discussion from "../../assets/past-programmes/03-scaler-discussion.webp";
import participation from "../../assets/past-programmes/04-scaler-participation.webp";
import cohort from "../../assets/past-programmes/05-scaler-cohort.webp";
import speaker from "../../assets/past-programmes/06-scaler-speaker.webp";
import bullmoon3 from "../../assets/past-programmes/07-bullmoon-exclusive-3.webp";
import bullmoon from "../../assets/past-programmes/08-bullmoon-exclusive.webp";
import amornPortrait from "../../assets/directors/amorn.webp";
import piyaphanPortrait from "../../assets/directors/piyaphan.webp";
import wichetPortrait from "../../assets/directors/wichet.webp";
import boi from "../../assets/organisations/boi-enhanced.jpg";
import bankOfThailand from "../../assets/organisations/bank-of-thailand-enhanced.jpg";
import stockExchange from "../../assets/organisations/stock-exchange-enhanced.jpg";

export const archivePhotos = [
  {
    id: "scaler-group",
    src: group,
    caption: "ภาพหมู่จากหลักสูตร 2morrow Scaler ที่ผ่านมา",
    width: 700,
    height: 394,
  },
  {
    id: "scaler-directors-talk",
    src: talk,
    caption: "บรรยากาศ Directors’ Talk จากหลักสูตร 2morrow Scaler",
    width: 2048,
    height: 1365,
  },
  {
    id: "scaler-discussion",
    src: discussion,
    caption: "การแลกเปลี่ยนมุมมองในหลักสูตร 2morrow Scaler",
    width: 2048,
    height: 1365,
  },
  {
    id: "scaler-participation",
    src: participation,
    caption: "การมีส่วนร่วมและกิจกรรมในหลักสูตร 2morrow Scaler",
    width: 2048,
    height: 1363,
  },
  {
    id: "scaler-cohort",
    src: cohort,
    caption: "ภาพผู้เข้าร่วมหลักสูตร 2morrow Scaler รุ่นที่ผ่านมา",
    width: 2048,
    height: 1365,
  },
  {
    id: "scaler-speaker",
    src: speaker,
    caption: "การบรรยายในหลักสูตร 2morrow Scaler ที่ผ่านมา",
    width: 700,
    height: 472,
  },
  {
    id: "bullmoon-three",
    src: bullmoon3,
    caption: "สื่อประชาสัมพันธ์ BullMoon Exclusive รุ่นก่อน",
    width: 700,
    height: 394,
  },
  {
    id: "bullmoon-exclusive",
    src: bullmoon,
    caption: "สื่อประชาสัมพันธ์หลักสูตร BullMoon Exclusive ที่ผ่านมา",
    width: 700,
    height: 394,
  },
];

export const selectedArchivePhotos = [archivePhotos[2], archivePhotos[3]];

export const curriculum = [
  {
    title: "บริบทธุรกิจและโอกาสในไทย",
    text: "เข้าใจเศรษฐกิจ โอกาสการลงทุน และบริบทที่ควรรู้ก่อนขยายธุรกิจในไทย",
  },
  {
    title: "นโยบาย การเงิน และตลาดทุน",
    text: "เชื่อมมุมมองด้านการลงทุน ระบบการเงิน และตลาดทุน ผ่านผู้เกี่ยวข้องและการดูงาน",
  },
  {
    title: "กลยุทธ์ธุรกิจข้ามพรมแดน",
    text: "แลกเปลี่ยนแนวทางทำธุรกิจจีน–ไทย และการทำงานร่วมกับภาครัฐและเอกชน",
  },
  {
    title: "เครือข่ายผู้บริหารจีน–ไทย",
    text: "รู้จักกันผ่านบทสนทนา กิจกรรม Networking และ Business Trip ร่วมกัน",
  },
];

export const learningOrganisations = [
  {
    name: "BOI",
    detail: "เปิดมุมมองการลงทุนในประเทศไทย",
    image: boi,
    alt: "ภาพประกอบอาคาร BOI ปรับมุมและแสงด้วย AI สำหรับเว็บร่าง",
    width: 1536,
    height: 1024,
    position: "center 55%",
  },
  {
    name: "ธนาคารแห่งประเทศไทย",
    detail: "เข้าใจเศรษฐกิจและระบบการเงินไทย",
    image: bankOfThailand,
    alt: "ภาพประกอบอาคารธนาคารแห่งประเทศไทย ปรับแสงด้วย AI สำหรับเว็บร่าง",
    width: 1536,
    height: 1024,
    position: "center 55%",
  },
  {
    name: "ตลาดหลักทรัพย์แห่งประเทศไทย",
    detail: "เรียนรู้บทบาทและโอกาสในตลาดทุน",
    image: stockExchange,
    alt: "ภาพประกอบอาคารตลาดหลักทรัพย์แห่งประเทศไทย ปรับมุมและแสงด้วย AI สำหรับเว็บร่าง",
    width: 1536,
    height: 1024,
    position: "center 43%",
  },
];

export const directors: Director[] = [
  {
    name: "ปิยพันธ์ วงศ์ยะรา",
    portrait: piyaphanPortrait,
    role: "ผู้ก่อตั้ง",
    organisation: "Stock2morrow",
    credentials: "ผู้ร่วมก่อตั้งหลักสูตร 2morrow Scaler",
  },
  {
    name: "ดร. อมร มีมะโน",
    portrait: amornPortrait,
    alternateName: "อีกชื่อที่ใช้: ดร. ภูปชัย มโนนันทร์",
    role: "ผู้ก่อตั้ง",
    organisation: "AJ Advance Technology",
    credentials: "บริษัท เอเจ แอดวานซ์ เทคโนโลยี จำกัด (มหาชน)",
  },
  {
    name: "วิเชฐ ตันติวานิช",
    portrait: wichetPortrait,
    role: "ประธานกรรมการ",
    organisation: "บริษัท เอเชีย เอวิเอชั่น จำกัด (มหาชน)",
    credentials: "นายกสมาคมผู้ประกอบการธุรกิจครอบครัว (AFBE)",
  },
];

export const panelContent: Record<
  Exclude<PanelId, "language">,
  PanelDetails
> = {
  programme: {
    title: "หลักสูตรและรูปแบบการเรียนรู้",
    text: "หลักสูตร Networking สำหรับผู้บริหารและเจ้าของธุรกิจจีน–ไทย ที่ต้องการเข้าใจบริบทธุรกิจของประเทศไทย และสร้างความสัมพันธ์ผ่านการเรียนรู้และประสบการณ์ร่วมกัน",
    items: [
      "เรียนรู้บริบทธุรกิจ การลงทุน และการขยายธุรกิจข้ามพรมแดน",
      "แลกเปลี่ยนกับผู้บริหาร เจ้าของธุรกิจ และผู้เกี่ยวข้องในแต่ละหัวข้อ",
      "กิจกรรมดูงานและ Networking ในกรุงเทพฯ และต่างจังหวัด",
      "สถานที่เรียนครอบคลุมมหาวิทยาลัยธรรมศาสตร์และสถานที่จัดกิจกรรมตามกำหนดการ",
    ],
    note: "รูปแบบเบื้องต้นวางไว้ 9 ครั้งในระยะเวลาประมาณ 2 เดือน กำหนดการของแต่ละรุ่นจะแจ้งก่อนยืนยันสิทธิ์",
  },
  experience: {
    title: "มุมมองใหม่จากประสบการณ์ตรง",
    text: "บทสนทนาที่ดีเริ่มจากการได้พบผู้เกี่ยวข้องจริง หลักสูตรผสานการเรียน การดูงาน และเวลาในการทำความรู้จักระหว่างผู้เข้าร่วม",
    items: [
      "ภาคนโยบายและการส่งเสริมการลงทุน เช่น BOI",
      "ระบบการเงินและตลาดทุน เช่น ธนาคารแห่งประเทศไทย ตลาดหลักทรัพย์ฯ และ ก.ล.ต.",
      "องค์กรธุรกิจชั้นนำ เช่น ปตท. และบริษัทที่เกี่ยวข้องกับหัวข้อการเรียนรู้",
    ],
    note: "หน่วยงานและกิจกรรมข้างต้นเป็นแนวทางการจัดหลักสูตร รายชื่อผู้แทนและการดูงานของแต่ละรุ่นจะแจ้งในกำหนดการที่ยืนยันแล้ว",
  },
  approach: {
    title: "ความรู้ ประสบการณ์ และความสัมพันธ์",
    text: "เราจัดพื้นที่ให้ผู้บริหารจีนที่สนใจประเทศไทยได้แลกเปลี่ยนกับผู้บริหารและเจ้าของธุรกิจไทย ผ่านบทเรียน การเดินทาง และกิจกรรมที่ช่วยให้รู้จักกันมากขึ้น",
    items: [
      "เข้าใจบริบทธุรกิจก่อนมองหาโอกาสใหม่",
      "เรียนรู้มุมมองจากคนที่มีประสบการณ์ในเรื่องนั้น",
      "สร้างบทสนทนาและความสัมพันธ์ที่พัฒนาต่อได้",
    ],
  },
  team: {
    title: "ผู้ดูแลและผู้อำนวยการหลักสูตร",
    text: "ผู้บริหารจากหลากหลายภาคธุรกิจ ร่วมถ่ายทอดประสบการณ์และสนับสนุนการสร้างเครือข่ายระหว่างผู้เข้าร่วมหลักสูตร",
    items: directors.map(
      ({ name, role, organisation }) => `${name} · ${role} ${organisation}`,
    ),
  },
  enquire: {
    title: "รายละเอียดการเข้าร่วม",
    text: "สำหรับผู้บริหาร ผู้ประกอบการ และเจ้าของธุรกิจจีน–ไทยที่สนใจเรียนรู้บริบทธุรกิจในประเทศไทย พร้อมแลกเปลี่ยนประสบการณ์และสร้างความสัมพันธ์ระหว่างกัน",
    items: [
      "แนะนำตัวสั้น ๆ พร้อมชื่อ บริษัท และบริบทธุรกิจ",
      "ทีมงานตรวจสอบข้อมูลเบื้องต้นและแจ้งรายละเอียดของรุ่น",
      "ยืนยันสิทธิ์ตามเงื่อนไขและลำดับการชำระค่าหลักสูตร",
    ],
    note: "ค่าหลักสูตรเบื้องต้น 300,000 THB ต่อท่าน ราคา รายการที่รวม กำหนดการ และช่องทางติดต่อรอการยืนยัน",
  },
  menu: { title: "ChinThai Exclusive", text: "" },
};
