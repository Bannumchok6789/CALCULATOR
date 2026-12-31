โครงสร้าง ROOT — index.html อยู่ระดับแรก
บ้านนำโชค 6789 • สำหรับทดสอบก่อนเผยแพร่
ฐานอ้างอิง DATA-CENTER-V3.3-EASY4.gs และ RESULT-AUTO-V5.3-FULL.gs
ตรวจสอบเวลาที่ตั้งเองใน LR_CONFIG3 ก่อนใช้ เวลาใน catalog.js เป็นค่าเริ่มต้นของ RESULT AUTO
จับคู่ 58 รหัส MAIN10 แยกใบเปิดฮานอยจาก DC_HANOI_RAW_V1 ซึ่งระบบเดิมต้องอัปเดต ไม่รวมรัฐบาลไทยซึ่งมี API แยก
1. เพิ่ม BN_WEB.gs ในโปรเจกต์ Apps Script DATA CENTER V3.3 เดิม เพิ่มบรรทัดนี้ภายในฟังก์ชัน dc3Dispatch_(q) เป็นบรรทัดแรก โดยคง doPost และการตรวจ secret ไว้ครบ
   if(q.kind==='bnPublic')return bnPublic_();
2. รัน BN_WEB_REFRESH หนึ่งครั้ง ตรวจ log MAIN ready จำนวนที่พร้อมใช้งานและตลาดที่ไม่พบในปฏิทิน ตรวจโควตาและเวลาอ่าน Drive ก่อนตั้งรอบ แล้วรัน BN_WEB_INSTALL เพื่ออ่าน MAIN ทุก 5 นาที อัปเดต deployment เดิมเป็นเวอร์ชันใหม่
3. ตั้ง DATA_CENTER_URL เป็น URL /exec ของ DC3 และ DATA_CENTER_KEY เป็นค่าเดิมเฉพาะฝั่ง Netlify Functions ห้ามใส่คีย์ในไฟล์หน้าเว็บหรือส่งทางแชท
4. ใส่ URL เชิญกลุ่มฟรีแล้วใน groupURL ของ config.js คง preview=false
5. แตก ZIP: index.html อยู่ระดับแรก ไม่ต้องเข้า Web/public อีก
   ถ้าใช้ Netlify ผ่าน Git ให้เลือก root ของโปรเจกต์และใช้ netlify.toml (build node build.mjs, publish dist, functions netlify/functions)
   ถ้าใช้ CLI ให้รัน node build.mjs แล้ว netlify deploy --dir=dist --functions=netlify/functions เพื่อทดสอบ draft ก่อน
   หากอัปโหลดแบบ static/ลากวาง จะเปิดหน้าเว็บได้แต่ไม่สร้าง Netlify Function และยังไม่เชื่อมผลจริง
   สำหรับการอัปโหลดเฉพาะหน้าเว็บ static ให้ใช้ index.html, catalog.js, config.js เท่านั้น ไม่อัปโหลด BN_WEB.gs หรือ source ฝั่ง server
ตรวจผลและวันที่จริงเทียบ MAIN10 ทุกกลุ่ม โดยเฉพาะตลาดข้ามคืน เช็กตลาดที่ขึ้นรอยืนยันปฏิทินกับรหัสใน Market Calendar
ตรวจปุ่มบนมือถือและตรวจว่าพาเข้ากลุ่มที่ต้องการ
หน้าเว็บตรวจทุก 15 วินาที (CDN cache 15 วินาที; ไม่เรียกซ้อน; คงผลเดิมเมื่อเชื่อมต่อไม่ได้) ข้อมูลจากแคช GAS อายุไม่เกิน 10 นาที อาจล่าช้าตามรอบสร้างข้อมูล ไม่ใช่ push แบบทันที
หากต้องยกเลิกการอ่านตามรอบ ลบเฉพาะ trigger BN_WEB_REFRESH

อัปเดตหน้าเว็บ: เพิ่มการ์ด LINE สำหรับกลุ่มแนวทาง @376smcaa (แยกปุ่ม Telegram ฟรี)
ไม่มีการเปลี่ยนค่า GAS, Netlify Functions หรือข้อมูล DC3
ลิงก์เพิ่มเพื่อน https://line.me/R/ti/p/%40376smcaa — ผู้ดูแลตรวจปลายทางบัญชีบนมือถือก่อนเผยแพร่
