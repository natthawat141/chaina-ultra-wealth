# chaina ultra wealth

Private development workspace for a premium Chinese–Thai executive networking course.

**ชื่อที่ใช้ในเว็บร่าง: ChinThai Exclusive** ตามสไลด์และคำสั่งล่าสุดของผู้จัด ชื่อสุดท้ายยังไม่เคาะ `chaina-ultra-wealth` เป็นชื่อ repository ส่วน Thailand Privé เป็นชื่อสำรวจภาพลักษณ์เดิม ผู้ใช้ให้ตัด Nexus และกลับมาใช้ TP เดิมหลังไม่เลือกโลโก้ CT

## เปิดโปรเจกต์ React

```sh
cd landing
npm ci
npm run dev
```

เปิด http://127.0.0.1:8765/

```sh
npm run build
npm run preview
```

ใช้ Node.js 20.x ตั้งแต่ 20.19 หรือ Node.js ตั้งแต่ 22.12 ขึ้นไปตามข้อกำหนดของ Vite

## ไฟล์หลัก

- `landing/` — React + Vite prototype ที่ผู้ใช้เลือก มี Hero, เนื้อหาไทยรอบแรก, ภาพหลักสูตรที่ผ่านมา, เมนูมือถือ และลายพื้น SVG
- `PROJECT_BRIEF.md` — ข้อมูลจากผู้จัด พร้อมสถานะชื่อ รายชื่อเป้าหมาย และกำหนดการต้นฉบับ
- `AGENTS.md` — ขอบเขตการทำงานและสิ่งที่ผู้ใช้เลือก
- `.agents/skills/chinthai-luxury-identity/` — สกิลและสำเนา asset ที่เลือก ตั้งให้ใช้เมื่อผู้ใช้เรียกเท่านั้น
- `ci-revision/` — ภาพสำรวจ CI / Hero และ prompts ต้นทาง
- `pattern-study/` — ลายเวกเตอร์และภาพเทียบสี
- `references/client-brief/` — ภาพเอกสารที่ผู้จัดให้
- `references/past-programmes/` — ภาพหลักสูตรเก่า 8 ภาพ พร้อมต้นฉบับและแค็ตตาล็อก
- `ci-study/` — การทดลองแรกที่ถูกปฏิเสธ เก็บเป็นประวัติ ไม่ใช่แบบที่อนุมัติ

## ทิศทางที่เลือก

- สีเบอร์กันดี `#4B1828` กับงาช้าง `#F3EFE8`
- ใช้โลโก้ TP เดิมที่ `landing/assets/monogram.svg`; CT ที่ `landing/assets/chinthai-monogram.svg` เป็นร่างที่ผู้ใช้ไม่เลือก
- ภาพเต็มจอ โลโก้กลาง ลายเส้นสานเบาตามมุม และ responsive header
- เนื้อหาไทยรอบแรกตามบรีฟผู้จัด พร้อมประวัติทีมและภาพกิจกรรมเก่า 2 ภาพบนหน้าหลัก
- อังกฤษและจีนอยู่ระหว่างจัดเตรียม ราคา/กำหนดการ/ช่องทางติดต่อยังรอยืนยัน

ภาพคอนเซปต์และฉากหลังสร้างด้วย AI โลโก้ SVG วาดอ้างอิงจากภาพ CI ต้นทาง ไฟล์ฟอนต์มี license อยู่ในโฟลเดอร์ assets ไม่มีระบบสมัคร ชำระเงิน หรือรับข้อมูลผู้สมัครจริง
