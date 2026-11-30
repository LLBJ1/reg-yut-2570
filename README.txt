BJ1 V1.3.9 FULL — Search normalization fix
สำรองฐานข้อมูลก่อนอัปเกรด
แทน Code.gs แล้ว Save > Deploy > Manage deployments > Edit > New version > Deploy (URL เดิม)
ไม่ต้อง Run setup หรือ resetAdminCredential หากใช้ V1.3.8 อยู่แล้ว
อัปโหลด index.html, admin.html, sw.js, version.json, manifest.webmanifest และ icon PNG ทั้งสามไฟล์ที่ root GitHub พร้อมกัน
ตรวจ URL /exec โดยเปิดในเบราว์เซอร์ ควรแสดง version 1.3.9
หากค้นหาไม่สำเร็จ Run diagnoseLookup139 ใน Apps Script แล้วดู Execution log (สถิติโดยไม่เปิดเผยข้อมูลบุคคล)
การค้นหาต้องตรงทั้งข้อมูลและเบอร์โทร และพบเพียงหนึ่งใบสมัคร ไม่ลดเงื่อนไขตรวจสอบ
