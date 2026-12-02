BJ1 V1.4.2 — Database Integrity Update
1. ใช้ backend/Code.gs แทนโค้ดเดิมใน Apps Script เดิม Save
2. เลือก previewRegistrationRepair แล้ว Run จาก editor ดู Execution log (ไม่แก้ข้อมูล)
3. ตรวจจำนวนรายการและเลขแถวที่ต้องตรวจสอบ จากนั้นเลือก repairRegistrationData แล้ว Run หนึ่งครั้ง ช่วงไม่มีผู้กรอกข้อมูลหรือแก้ชีตโดยตรง
4. ระบบสำรองแท็บ Registrations เป็น RegBackup_... ใน spreadsheet เดิมและซ่อนไว้ก่อนแก้ไข ห้ามแชร์ spreadsheet ให้บุคคลที่ไม่เกี่ยวข้อง (การซ่อนแท็บไม่ใช่การป้องกันสิทธิ์)
5. ตรวจคอลัมน์ D E M O เป็น Plain Text และเบอร์โทรที่ซ่อมแล้วมี 10 หลัก ตรวจ reviewRows ใน log ด้วยตนเอง ไม่แก้ชื่อผู้ปกครองหรือรหัสที่กำกวมอัตโนมัติ
6. Deploy > Manage deployments > Edit > New version > Deploy ใช้ URL เดิม ไม่ต้อง run setup หรือ reset password
7. อัปโหลด index.html admin.html sw.js version.json manifest.webmanifest icon-180.png icon-192.png icon-512.png ไป GitHub
8. ทดสอบสมัคร ค้นหา แก้ไข และ Admin ด้วยข้อมูลทดสอบที่ได้รับอนุญาต
หมายเหตุ: ระบบซ่อมเฉพาะรูปแบบที่ตรวจสอบได้ ไม่ยืนยันว่าเบอร์โทรเป็นของบุคคลนั้นจริง ไม่ลบข้อมูลหรือเปลี่ยนสถานะ เก็บ backup ไว้ตามนโยบายโรงเรียน จำกัดสิทธิ์ผู้เข้าถึง หลีกเลี่ยงการแก้ชีตพร้อมกับการซ่อม
