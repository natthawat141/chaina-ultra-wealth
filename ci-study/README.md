# Thailand Business Immersion — CI study

เปิด `index.html` เพื่อดูพรีเซนต์พร้อมเปรียบเทียบ CI สองแนวทาง กดขยาย A/B และเปิดบอร์ดต้นฉบับได้

- `baseline/` — ผลดิบจากซับเอเจนต์ ชื่อ Common Ground พร้อม prompt และ rationale
- `adrien/` — GROUNDWORK identity board, website prototype, SVG marks และ rationale
- `assets/` — ฟอนต์ท้องถิ่นพร้อม OFL licenses
- `evidence/` — PNG ที่ render จาก HTML จริง และผลการตรวจ
- `METHOD.md` — วิธีทดลอง ข้อจำกัด และแหล่งข้อมูล
- `build_adrien.py` — สร้าง HTML และ SVG ของฝั่ง B
- `capture.cjs` — สคริปต์ capture ในสภาพแวดล้อมของงานนี้ ใช้ dependency/runtime ที่ติดตั้งอยู่ในเครื่อง ไม่ใช่โปรเจกต์ npm ที่พร้อมใช้ข้ามเครื่อง

HTML เปิดจากไฟล์ได้โดยไม่ต้อง build และไม่เรียกบริการสมัคร/ชำระเงินจริง หากต้องการเปิดผ่าน HTTP ให้รัน `python3 -m http.server 8765 --bind 127.0.0.1 --directory ci-study` จาก workspace root

เป็นข้อเสนอสำหรับบรีฟสมมติ ชื่อยังไม่ตรวจสิทธิ์ ข้อความจีนยังต้องตรวจโดยผู้เชี่ยวชาญ และไม่มีหน่วยงานรับรอง/การเข้าพบที่ยืนยันแล้ว ผลงานไม่พิสูจน์ว่าบทบาทสมมติให้ผลเหนือกว่า AI อีกตัว
