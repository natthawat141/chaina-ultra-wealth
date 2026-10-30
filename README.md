# chaina ultra wealth

Private development workspace for a premium Chinese–Thai executive networking course.

**ชื่อหลักสูตรยังไม่สรุป** `chaina-ultra-wealth` เป็นชื่อ repository ตามที่ผู้ใช้ตั้ง ส่วน ChinThai Exclusive Nexus เป็นชื่อทำงานในบรีฟ และ Thailand Privé เป็นชื่อที่ใช้สำรวจภาพลักษณ์ ไม่ใช่ชื่อหลักสูตรที่ยืนยันแล้ว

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

- `landing/` — React + Vite prototype ที่ผู้ใช้เลือก มี Hero, ส่วน Lorem ipsum สำหรับทดลอง scrolling, เมนูมือถือ และลายพื้น SVG
- `PROJECT_BRIEF.md` — ข้อมูลจากผู้จัด พร้อมสถานะชื่อ รายชื่อเป้าหมาย และกำหนดการต้นฉบับ
- `AGENTS.md` — ขอบเขตการทำงานและสิ่งที่ผู้ใช้เลือก
- `.agents/skills/chinthai-luxury-identity/` — สกิลและสำเนา asset ที่เลือก ตั้งให้ใช้เมื่อผู้ใช้เรียกเท่านั้น
- `ci-revision/` — ภาพสำรวจ CI / Hero และ prompts ต้นทาง
- `pattern-study/` — ลายเวกเตอร์และภาพเทียบสี
- `references/client-brief/` — ภาพเอกสารที่ผู้จัดให้
- `ci-study/` — การทดลองแรกที่ถูกปฏิเสธ เก็บเป็นประวัติ ไม่ใช่แบบที่อนุมัติ

## ทิศทางที่เลือก

- สีเบอร์กันดี `#4B1828` กับงาช้าง `#F3EFE8`
- โลโก้ TP ที่ `landing/assets/monogram.svg` เป็นแบบที่ผู้ใช้ชอบ ให้รักษารูปทรงไว้
- ภาพเต็มจอ โลโก้กลาง ลายเส้นสานเบาตามมุม และ responsive header
- ข้อความหน้าเว็บยังเป็น Lorem ipsum; เนื้อหาจริงอยู่ระหว่างการคุยรายละเอียด

ภาพคอนเซปต์และฉากหลังสร้างด้วย AI โลโก้ SVG วาดอ้างอิงจากภาพ CI ต้นทาง ไฟล์ฟอนต์มี license อยู่ในโฟลเดอร์ assets ไม่มีระบบสมัคร ชำระเงิน หรือรับข้อมูลผู้สมัครจริง
