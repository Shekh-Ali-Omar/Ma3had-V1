# دليل الإعداد والتشغيل - معهد الإمام الشاطبي

## 📋 المتطلبات الأساسية

- Node.js (الإصدار 16 أو أحدث)
- MongoDB (محلي أو MongoDB Atlas)
- npm أو yarn

## 🚀 خطوات الإعداد

### 1. إعداد Back-end

```bash
# الانتقال إلى مجلد Back-end
cd back-end

# تثبيت الحزم
npm install

# إنشاء ملف .env
# انسخ محتوى .env.example وأنشئ ملف .env مع القيم الصحيحة
```

**ملف .env للـ Back-end:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ma3had
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

```bash
# تشغيل السيرفر
npm run dev
```

السيرفر سيعمل على: `http://localhost:5000`

### 2. إعداد Front-end

```bash
# الانتقال إلى مجلد Front-end
cd front-end

# تثبيت الحزم
npm install

# إنشاء ملف .env (اختياري)
# إذا كنت تستخدم عنوان API مختلف
```

**ملف .env للـ Front-end (اختياري):**
```env
VITE_API_URL=http://localhost:5000/api
```

```bash
# تشغيل التطبيق
npm run dev
```

التطبيق سيعمل على: `http://localhost:3000`

## 📁 هيكل المشروع

```
Ma3had/
├── back-end/              # Node.js + Express API
│   ├── controllers/      # Controllers للـ API
│   ├── models/          # MongoDB Models
│   ├── routes/           # API Routes
│   ├── middleware/      # Authentication & Authorization
│   └── server.js        # نقطة البداية
│
├── front-end/            # React Application
│   ├── src/
│   │   ├── components/  # المكونات المشتركة
│   │   ├── pages/       # صفحات التطبيق
│   │   ├── context/     # Context API
│   │   ├── services/    # API Services
│   │   └── App.jsx     # المكون الرئيسي
│   └── package.json
│
└── README.md
```

## 🔐 إنشاء حساب Admin

بعد تشغيل Back-end، يمكنك إنشاء حساب Admin من خلال MongoDB أو من خلال API:

```bash
# POST /api/auth/register
{
  "fullName": "Admin User",
  "email": "admin@ma3had.com",
  "password": "admin123",
  "role": "admin"
}
```

ثم قم بتحديث المستخدم في MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@ma3had.com" },
  { $set: { role: "admin" } }
)
```

## 🎨 الهوية البصرية

- **اللون الأساسي**: `#047a64` (أخضر)
- **اللون الثانوي**: `#d2b368` (ذهبي)
- **خطوط العناوين**: Cairo / Amiri
- **خطوط النصوص**: Lato / Noto Sans Arabic

## 📚 المميزات الرئيسية

### للمستخدمين العاديين (Guest)
- تصفح الدورات والدروس
- تصفح المكتبة الرقمية
- مشاهدة البث المباشر
- التسجيل في الموقع

### للطلاب (Student)
- جميع مميزات Guest
- التسجيل في الدورات
- مشاهدة الدروس
- حل الاختبارات
- تتبع التقدم
- استلام الإشعارات

### للمعلمين (Teacher)
- جميع مميزات Student
- إنشاء وإدارة الدورات
- إضافة الدروس
- إنشاء الاختبارات
- متابعة تقدم الطلاب

### للمسؤولين (Admin)
- جميع المميزات
- إدارة المستخدمين
- إدارة جميع الدورات والدروس
- إدارة المكتبة الرقمية
- إدارة الإشعارات
- إحصائيات شاملة

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - تسجيل مستخدم جديد
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/me` - الحصول على بيانات المستخدم الحالي
- `POST /api/auth/forgot-password` - نسيان كلمة المرور

### Courses
- `GET /api/courses` - الحصول على جميع الدورات
- `GET /api/courses/:id` - الحصول على دورة محددة
- `POST /api/courses` - إنشاء دورة جديدة (Teacher/Admin)
- `PUT /api/courses/:id` - تحديث دورة (Teacher/Admin)
- `DELETE /api/courses/:id` - حذف دورة (Teacher/Admin)
- `POST /api/courses/:id/enroll` - التسجيل في دورة (Student)

### Lessons
- `GET /api/lessons` - الحصول على جميع الدروس
- `GET /api/lessons/:id` - الحصول على درس محدد
- `POST /api/lessons` - إنشاء درس جديد (Teacher/Admin)
- `POST /api/lessons/:id/complete` - إكمال درس (Student)

### Tests
- `GET /api/tests/lesson/:lessonId` - الحصول على اختبارات درس
- `GET /api/tests/:id` - الحصول على اختبار محدد
- `POST /api/tests/:id/submit` - تقديم اختبار (Student)

### Books
- `GET /api/books` - الحصول على جميع الكتب
- `GET /api/books/:id` - الحصول على كتاب محدد
- `POST /api/books/:id/download` - تحميل كتاب

### Users
- `GET /api/users/profile` - الحصول على الملف الشخصي
- `GET /api/users/progress` - الحصول على التقدم
- `GET /api/users/notifications` - الحصول على الإشعارات

## 🛠️ التطوير

### Back-end Development
```bash
cd back-end
npm run dev  # يستخدم nodemon لإعادة التشغيل التلقائي
```

### Front-end Development
```bash
cd front-end
npm run dev  # Vite dev server مع Hot Reload
```

### Build for Production

**Front-end:**
```bash
cd front-end
npm run build
```

**Back-end:**
```bash
cd back-end
npm start
```

## 📝 ملاحظات مهمة

1. **MongoDB**: تأكد من تشغيل MongoDB قبل تشغيل Back-end
2. **CORS**: تم تفعيل CORS في Back-end للسماح بالاتصال من Front-end
3. **JWT**: Tokens صالحة لمدة 7 أيام (قابلة للتعديل في .env)
4. **File Upload**: حالياً يتم استخدام روابط خارجية للصور والفيديوهات. يمكن إضافة Multer لرفع الملفات لاحقاً

## 🐛 استكشاف الأخطاء

### مشكلة الاتصال بـ MongoDB
- تأكد من تشغيل MongoDB
- تحقق من صحة `MONGO_URI` في ملف `.env`

### مشكلة CORS
- تأكد من أن Back-end يعمل على المنفذ الصحيح
- تحقق من إعدادات Proxy في `vite.config.js`

### مشكلة Authentication
- تحقق من وجود Token في localStorage
- تأكد من صحة `JWT_SECRET` في Back-end

## 📞 الدعم

للمساعدة والدعم، يرجى فتح Issue في المستودع.

