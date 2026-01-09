# 🔐 إعداد ملفات البيئة (.env)

## 📋 ملخص

**لا يوجد ملف `.env` في المشروع حالياً** - يجب إنشاؤه يدوياً قبل تشغيل المشروع.

ملفات `.env` موجودة في `.gitignore` لحماية المعلومات الحساسة (مفاتيح API، كلمات المرور، إلخ).

---

## ✅ تم إنشاء ملفات القوالب (.env.example)

تم إنشاء ملفين كقوالب:
- `back-end/.env.example` - قالب لملف بيئة Back-end
- `front-end/.env.example` - قالب لملف بيئة Front-end

---

## 🚀 خطوات الإعداد

### 1. إعداد Back-end

#### أ) نسخ ملف القالب:
```bash
cd back-end
copy .env.example .env
```

أو في Linux/Mac:
```bash
cd back-end
cp .env.example .env
```

#### ب) تعديل ملف `.env` بالقيم الصحيحة:

افتح ملف `back-end/.env` وعدّل القيم التالية:

```env
# Server Configuration
PORT=5000

# MongoDB Configuration
# إذا كان MongoDB محلي:
MONGO_URI=mongodb://localhost:27017/ma3had

# إذا كنت تستخدم MongoDB Atlas (السحابي):
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ma3had?retryWrites=true&w=majority

# JWT Configuration
# ⚠️ مهم: غيّر هذا المفتاح في الإنتاج!
JWT_SECRET=ma3had_super_secret_jwt_key_2024_change_in_production
JWT_EXPIRE=7d

# Email Configuration (اختياري - لإعادة تعيين كلمة المرور)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

**ملاحظات مهمة:**
- `MONGO_URI`: تأكد من تشغيل MongoDB أو استخدام MongoDB Atlas
- `JWT_SECRET`: يجب أن يكون مفتاح سري قوي (غيّره في الإنتاج!)
- `EMAIL_*`: اختياري - فقط إذا كنت تريد تفعيل إعادة تعيين كلمة المرور

---

### 2. إعداد Front-end (اختياري)

ملف `.env` في Front-end اختياري لأن القيمة الافتراضية موجودة في الكود.

#### أ) إذا كنت تريد استخدام عنوان API مختلف:

```bash
cd front-end
copy .env.example .env
```

#### ب) تعديل ملف `.env`:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

**ملاحظة:** إذا لم تقم بإنشاء ملف `.env`، سيستخدم النظام القيمة الافتراضية: `http://localhost:5000/api`

---

## 🔍 التحقق من الإعداد

### Back-end:
```bash
cd back-end
npm run dev
```

إذا كان كل شيء صحيحاً، سترى:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

### Front-end:
```bash
cd front-end
npm run dev
```

---

## ⚠️ تحذيرات أمنية

1. **لا ترفع ملف `.env` إلى Git**
   - ملف `.env` موجود في `.gitignore` بالفعل
   - تأكد من عدم رفعه بالخطأ

2. **غيّر JWT_SECRET في الإنتاج**
   - استخدم مفتاح سري قوي ومعقد
   - لا تستخدم نفس المفتاح في التطوير والإنتاج

3. **احمِ معلومات MongoDB**
   - لا تشارك `MONGO_URI` مع أي شخص
   - إذا كنت تستخدم MongoDB Atlas، استخدم كلمة مرور قوية

4. **معلومات البريد الإلكتروني**
   - إذا كنت تستخدم Gmail، استخدم "App Password" بدلاً من كلمة المرور العادية
   - لا تشارك هذه المعلومات

---

## 🐛 استكشاف الأخطاء

### خطأ: "Cannot find module 'dotenv'"
```bash
cd back-end
npm install
```

### خطأ: "MongoDB connection error"
- تأكد من تشغيل MongoDB محلياً، أو
- تحقق من صحة `MONGO_URI` في ملف `.env`

### خطأ: "JWT_SECRET is not defined"
- تأكد من وجود ملف `.env` في مجلد `back-end`
- تأكد من وجود `JWT_SECRET` في الملف

### خطأ: "CORS error" في Front-end
- تأكد من أن Back-end يعمل على `http://localhost:5000`
- تحقق من قيمة `VITE_API_URL` في `front-end/.env`

---

## 📝 ملخص الملفات

| الملف | الموقع | مطلوب؟ | الوصف |
|------|--------|--------|-------|
| `.env` | `back-end/` | ✅ نعم | ملف البيئة للـ Back-end |
| `.env.example` | `back-end/` | ✅ موجود | قالب لملف `.env` |
| `.env` | `front-end/` | ⚪ اختياري | ملف البيئة للـ Front-end |
| `.env.example` | `front-end/` | ✅ موجود | قالب لملف `.env` |

---

## ✅ الخطوات التالية

بعد إنشاء ملف `.env`:

1. ✅ تأكد من تشغيل MongoDB
2. ✅ شغّل Back-end: `cd back-end && npm run dev`
3. ✅ شغّل Front-end: `cd front-end && npm run dev`
4. ✅ افتح المتصفح: `http://localhost:3000`

---

**تم إنشاء هذا الملف لمساعدتك في إعداد ملفات البيئة بشكل صحيح** 🎉

