BJ1 V1.4.3 — Registration Gender Control
อัปเกรดจาก V1.4.2: วาง backend/Code.gs แทนโค้ดเดิม Save และ Deploy New version ผ่าน deployment เดิม จากนั้นอัปโหลด index.html, admin.html, sw.js, version.json, manifest.webmanifest และ icon ทั้ง 3 ไฟล์บน GitHub
ค่าเริ่มต้นรับเฉพาะเพศชาย หากยังไม่มีการตั้งค่า registrationGender ใน Settings ไม่ต้อง Run setup หรือซ่อมข้อมูลซ้ำ
Admin > ตั้งค่าระบบ > เพศที่เปิดรับสมัคร: ชาย / หญิง / ทั้งหมด แล้วบันทึก
ใบสมัครเดิมไม่ถูกลบและยังตรวจสอบได้ การแก้ไขใบสมัครเดิมยังแสดงเพศเพื่อรักษาข้อมูลเดิม
คง Session และระบบซ่อมข้อมูลจาก V1.4.2
