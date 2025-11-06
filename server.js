// server.js (เวอร์ชันอัปเกรด: เพิ่มท่าออกกำลังกาย)
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// --- 1. ข้อมูล Mock Data (แทนฐานข้อมูล) ---

const categoriesData = [
    { "Id": 1, "Name": "ฝึกการทรงตัว" },
    { "Id": 2, "Name": "เสริมสร้างกล้ามเนื้อ" },
    { "Id": 3, "Name": "เพิ่มความยืดหยุ่น" }
];

// ********* NEU! (ใหม่!) *********
// เพิ่มข้อมูลท่าออกกำลังกาย
// ... (ส่วน categoriesData เหมือนเดิม) ...

// ********* อัปเกรดข้อมูลท่าออกกำลังกาย *********
const exercisesData = [
    // หมวด 1: ฝึกการทรงตัว
    { "Id": 101, "CategoryId": 1, "Name": "ยืนขาเดียว", "Description": "ยืนตรง พยายามทรงตัวบนขาข้างเดียว...", "youtubeId": "AkndecLITvg" },
    { "Id": 102, "CategoryId": 1, "Name": "เดินต่อเท้า", "Description": "เดินบนเส้นตรง โดยให้ส้นเท้าข้างหนึ่งแตะปลายเท้าอีกข้าง...", "youtubeId": "lF0BU1bRjBk" },
    { "Id": 103, "CategoryId": 1, "Name": "เขย่งปลายเท้า", "Description": "ยืนตรง เขย่งปลายเท้าขึ้น-ลงช้าๆ 10 ครั้ง...", "youtubeId": "hkE6ANduCAU"}, // ยังไม่มีวิดีโอ

    // หมวด 2: เสริมสร้างกล้ามเนื้อ
    { "Id": 201, "CategoryId": 2, "Name": "ลุกนั่งเก้าอี้", "Description": "นั่งบนเก้าอี้ที่มั่นคง แล้วลุกขึ้นยืนโดยไม่ใช้มือช่วย...", "youtubeId": "EQllz1zBp4Y" },
    { "Id": 202, "CategoryId": 2, "Name": "ยกขวดน้ำ", "Description": "ถือขวดน้ำขนาดเล็กไว้ในมือ (แทนดัมเบล)...", "youtubeId": "5jp_uLDxGpw" },

    // หมวด 3: เพิ่มความยืดหยุ่น
    { "Id": 301, "CategoryId": 3, "Name": "ยืดเหยียดคอ", "Description": "ค่อยๆ เอียงศีรษะไปด้านข้าง ค้างไว้ 15-30 วินาที...", "youtubeId": "ZM7om6d05Ls" },
    { "Id": 302, "CategoryId": 3, "Name": "ยืดหัวไหล่", "Description": "ยกแขนข้างหนึ่งพาดไปอีกด้าน...", "youtubeId": "5l47pjkEn7k" } // ยังไม่มีวิดีโอ
];

// ... (ส่วนที่เหลือของ server.js เหมือนเดิมครับ) ...

// ********* NEU! (ใหม่!) *********
// เพิ่มข้อมูลดนตรีผ่อนคลาย
const relaxingMusicData = [
    { "Id": 901, "Title": "ดนตรีเปียโนผ่อนคลาย", "Description": "ดนตรีบรรเลงเบาๆ เหมาะสำหรับการพักผ่อน หรือทำสมาธิ", "youtubeId": "JYHNfT8BmDA" },
    { "Id": 902, "Title": "เสียงธรรมชาติบำบัด", "Description": "เสียงน้ำไหลและนกร้องในป่า ช่วยให้จิตใจสงบ", "youtubeId": "JxH5qxOkYCk" },
    { "Id": 903, "Title": "ดนตรีกล่อมนอน", "Description": "คลื่นความถี่ที่ช่วยให้นอนหลับง่ายและลึกขึ้น", "youtubeId": "FjHGZj2IjBk" }
];
// (คุณสามารถหา ID วิดีโอ "relaxing music" ที่คุณชอบมาใส่เพิ่มได้เลย)

            // ********* NEU! (ใหม่!) *********
// เพิ่มข้อมูลบทความ
const articlesData = [
    { 
        "id": 1, 
        "title": "5 ประโยชน์ของการเดินออกกำลังกายสำหรับผู้สูงวัย", 
        "summary": "การเดินเป็นการออกกำลังกายที่ง่ายและปลอดภัยที่สุด แต่คุณรู้หรือไม่ว่ามันมีประโยชน์มากกว่าที่คิด...",
        "fullContent": "การเดินเป็นการออกกำลังกายที่ง่ายและปลอดภัยที่สุด แต่คุณรู้หรือไม่ว่ามันมีประโยชน์มากกว่าที่คิด...\n\n1. เสริมสร้างกระดูก: ช่วยป้องกันโรคกระดูกพรุน\n2. ควบคุมน้ำหนัก: ช่วยเผาผลาญแคลอรี\n3. สุขภาพจิตดี: การเดินช่วยลดความเครียดและทำให้อารมณ์ดีขึ้น\n4. นอนหลับง่าย: ช่วยให้วงจรการนอนหลับดีขึ้น\n5. เข้าสังคม: สามารถเดินกับเพื่อนหรือครอบครัวได้"
        // (เราใช้ \n สำหรับการขึ้นบรรทัดใหม่)
    },
    { 
        "id": 2, 
        "title": "ทำไมการ 'ยืดเหยียด' ถึงสำคัญก่อนและหลังออกกำลังกาย", 
        "summary": "หลายคนมักมองข้ามการยืดเหยียด แต่สำหรับผู้สูงวัย นี่คือขั้นตอนที่ขาดไม่ได้เลย...",
        "fullContent": "หลายคนมักมองข้ามการยืดเหยียด แต่สำหรับผู้สูงวัย นี่คือขั้นตอนที่ขาดไม่ได้เลย\n\nการยืดเหยียด (Stretching) ช่วยเพิ่มความยืดหยุ่นของกล้ามเนื้อ ลดความเสี่ยงต่อการบาดเจ็บ และช่วยให้การไหลเวียนของโลหิตดีขึ้น\n\n- **ก่อนออกกำลังกาย:** ควรอบอุ่นร่างกาย (Warm-up) 5-10 นาที แล้วตามด้วยการยืดเหยียดแบบ 'Dynamic' (การยืดเหยียดแบบมีการเคลื่อนไหว)\n- **หลังออกกำลังกาย:** ควรคลายกล้ามเนื้อ (Cool-down) และตามด้วยการยืดเหยียดแบบ 'Static' (การยืดค้างไว้ 15-30 วินาที)"
    }
];

// --- 2. สร้าง API Endpoints ---

// API 1: ดึงหมวดหมู่ (เหมือนเดิม)
app.get("/api/categories", (req, res) => {
    console.log("มีการเรียก API /api/categories");
    res.json({
        "message": "success",
        "data": categoriesData
    });
});

// ********* NEU! (ใหม่!) *********
// API 2: ดึงท่าออกกำลังกายตามหมวดหมู่
// เช่น ถ้าเรียก /api/exercises/1 จะได้ท่าของหมวด 1
app.get("/api/exercises/:categoryId", (req, res) => {
    // ดึง categoryId จาก URL (เช่น "1", "2")
    const id = parseInt(req.params.categoryId); // แปลง "1" ให้เป็นเลข 1
    console.log(`มีการเรียก API /api/exercises/${id}`);

    // กรองข้อมูลเฉพาะท่าที่ตรงกับ CategoryId ที่ขอมา
    const matchingExercises = exercisesData.filter(ex => ex.CategoryId === id);

    res.json({
        "message": "success",
        "data": matchingExercises
    });
});

// ********* NEU! (ใหม่!) *********
// API 3: ดึงข้อมูลดนตรีผ่อนคลาย
app.get("/api/music", (req, res) => {
    console.log("มีการเรียก API /api/music");
    res.json({
        "message": "success",
        "data": relaxingMusicData
    });
});

        // ********* NEU! (ใหม่!) *********

// API 4: ดึง "รายการ" บทความทั้งหมด (แบบย่อ)
app.get("/api/articles", (req, res) => {
    console.log("มีการเรียก API /api/articles (list)");
    // เราจะส่งไปแค่ "บทสรุป" (summary) เพื่อให้หน้าแรกโหลดเร็ว
    const articleList = articlesData.map(article => {
        return {
            id: article.id,
            title: article.title,
            summary: article.summary
        };
    });
    res.json({ "message": "success", "data": articleList });
});

// API 5: ดึง "เนื้อหาเต็ม" ของบทความ 1 ชิ้น
// เช่น /api/articles/1
app.get("/api/articles/:articleId", (req, res) => {
    const id = parseInt(req.params.articleId);
    console.log(`มีการเรียก API /api/articles/${id} (detail)`);

    // ค้นหาบทความ
    const article = articlesData.find(a => a.id === id);

    if (article) {
        res.json({ "message": "success", "data": article });
    } else {
        res.status(404).json({ "message": "Article not found" });
    }
});

// --- 3. ตั้งค่าให้ Express เสิร์ฟไฟล์ Front-End --- (เหมือนเดิม)
app.use(express.static(path.join(__dirname, 'public')));

// --- 4. รันเซิร์ฟเวอร์ --- (เหมือนเดิม)
app.listen(PORT, () => {
    console.log("==================================================");
    console.log(`🎉 เซิร์ฟเวอร์ Express (เวอร์ชันอัปเกรด) กำลังทำงาน!`);
    console.log(`ไปที่เบราว์เซอร์แล้วเปิด: http://localhost:${PORT}`);
    console.log("==================================================");
});