# 🇹🇭 ไทยนิวส์ 24 (Thai News 24)

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
* **โครงสร้างและเนื้อหา (Structure)**: HTML5 Semantic Elements
* **รูปแบบการแสดงผล (Styling)**: Vanilla CSS3 (ใช้ CSS Custom Properties สำหรับระบบสลับธีมคอนทราสต์สูง/ปกติ)
* **ตรรกะและการช่วยเหลือ (Logic)**: Vanilla JavaScript (ไม่ใช้เฟรมเวิร์ก เพื่อให้ง่ายต่อการตรวจสอบโครงสร้าง DOM ดิบ)
* **เครื่องมือพัฒนา (Bundler)**: Vite (รองรับ Multi-page routing สำหรับ HTML หลายหน้า)

---

## 📂 โครงสร้างโฟลเดอร์ในโปรเจกต์ (Directory Structure)
```text
web/
├── css/
│   └── style.css                # ไฟล์สไตล์หลัก เช่น การตั้งค่าตัวแปรสี ขนาดฟอนต์ (rem) และ focus ring
├── images/
│   ├── logo.png                 # โลโก้แบรนด์ "ไทยนิวส์ 24"
│   └── bangkok_train.png        # ภาพประกอบข่าว
├── js/
│   └── main.js                  # สคริปต์หลักจัดการ Accessibility Control Bar (สลับธีม, ปรับขนาดฟอนต์)
├── index.html                   # หน้าแรก (Breaking News Ticker + ข่าวเด่น + ข่าวรอง + ข้อมูลทองคำ/อัตราแลกเปลี่ยน)
├── category.html                # หน้าหมวดหมู่ข่าวเศรษฐกิจ (มี Breadcrumbs, ตัวกรองข่าว และ Pagination)
├── article.html                 # หน้าอ่านบทความข่าว (มีปุ่มแชร์, ตารางข้อมูลแบบเปรียบเทียบ และคอมเมนต์ที่เข้าถึงได้)
├── video.html                   # หน้าวิดีโอข่าว (เครื่องเล่นวิดีโอจำลอง, ซับไตเติลภาษาไทยซิงก์เวลา และสวิตช์ Autoplay)
├── search.html                  # หน้าค้นหาข่าว (ฟอร์มค้นหาขั้นสูง, ค้นหาแบบละเว้นคำผิด และไฮไลต์คำที่ค้นหา)
├── .gitignore                   # ไฟล์สเปกการละเว้นไฟล์ของ Git (Ignored Files)
├── package.json                 # สคริปต์การรันและ devDependencies
├── README.md                    # คู่มือการใช้งานและรายละเอียดของโปรเจกต์นี้
└── vite.config.js               # การตั้งค่า Vite สำหรับ Multi-page Bundling
```

## 🏃 วิธีการใช้งานและรันโครงการ (How to Run)

คุณสามารถเปิดใช้งานเว็บไซต์ได้ 2 รูปแบบตามความสะดวก:

### รูปแบบที่ 1: ดับเบิลคลิกเปิดไฟล์ HTML โดยตรง (Static HTML / No Setup)
โครงการนี้ได้รับการปรับปรุงให้รองรับการทำงานในแบบ Static HTML อย่างสมบูรณ์แบบ คุณสามารถเปิดใช้งานหน้าเว็บได้ทันทีโดยไม่ต้องจำลองเซิร์ฟเวอร์หรือติดตั้งอะไรเพิ่มเติม:
1. เปิดโฟลเดอร์โปรเจกต์
2. ดับเบิลคลิกที่ไฟล์ [index.html](file:///d:/work/2569/WCAG/workshop/web/index.html) (หรือหน้าอื่นๆ เช่น [search.html](file:///d:/work/2569/WCAG/workshop/web/search.html)) เพื่อเข้าชมหน้าเว็บผ่านบราวเซอร์ได้ทันที โดยที่ JavaScript และระบบช่วยเหลือการเข้าถึง (Accessibility features) ทั้งหมดจะทำงานได้สมบูรณ์

### รูปแบบที่ 2: รันผ่าน Local Development Server (ด้วย Vite)
หากต้องการพัฒนาระบบต่อหรือทดสอบผ่านเซิร์ฟเวอร์จำลองในเครื่องคอมพิวเตอร์ของคุณ:
1. **ติดตั้ง Dependencies:**
   ```bash
   npm install
   ```

2. **เปิด Development Server:**
   ```bash
   npm run dev
   ```
   จากนั้นเข้าใช้งานผ่านลิงก์จำลอง: [http://localhost:5173/](http://localhost:5173/)

3. **ทำ Production Build:**
   ```bash
   npm run build
   ```
   และสามารถพรีวิวผลลัพธ์ของ Build ได้ด้วยคำสั่ง:
   ```bash
   npm run preview
   ```
