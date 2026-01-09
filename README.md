# معهد الإمام الشاطبي - Ma3had Al-Imam Al-Shatibi

مشروع ويب متكامل لمنصة تعليمية إسلامية مع نظام إدارة متقدم.

## 🏗️ هيكل المشروع

```
Ma3had/
├── front-end/          # تطبيق React JS + Tailwind CSS
├── back-end/           # تطبيق Node.js + Express + MongoDB
├── README.md
└── .env.example
```

## 🚀 البدء السريع

### متطلبات التشغيل
- Node.js (v16 أو أحدث)
- MongoDB (محلي أو Atlas)
- npm أو yarn

### تثبيت Front-end
```bash
cd front-end
npm install
npm start
```

### تثبيت Back-end
```bash
cd back-end
npm install
npm run dev
```

## 🎨 الهوية البصرية

- **اللون الأساسي**: #047a64 (أخضر)
- **اللون الثانوي**: #d2b368 (ذهبي)
- **خطوط العناوين**: Cairo / Amiri
- **خطوط النصوص**: Lato / Noto Sans Arabic

## 👥 الأدوار

- **Admin**: إدارة كاملة للمنصة
- **Teacher**: إدارة الدورات والطلاب
- **Student**: الوصول للمحتوى التعليمي
- **Guest**: تصفح محدود

## 📚 المميزات

- ✅ نظام تسجيل دخول متقدم
- ✅ إدارة الدورات والدروس
- ✅ مكتبة رقمية
- ✅ بث مباشر
- ✅ نظام اختبارات
- ✅ تتبع التقدم
- ✅ إشعارات

## 🔐 الأمان

- JWT للمصادقة
- Bcrypt لتشفير كلمات المرور
- Role-based Access Control
- Input Validation
- CORS & Rate Limiting

