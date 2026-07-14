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

## 🏃 วิธีการติดตั้งและรันโครงการ (How to Run)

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
