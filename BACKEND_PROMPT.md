# 🤖 برومبت تفصيلي عن Back-end - معهد الوقف الرقمي

## المهمة:
أنت مطور Back-end خبير. قمت ببناء نظام Back-end كامل لمنصة تعليمية إسلامية تسمى "معهد الوقف الرقمي". المطلوب منك شرح تفصيلي عن كيفية عمل هذا النظام.

## البنية التقنية:

### التقنيات المستخدمة:
- **Node.js** مع **Express.js** لإطار العمل
- **MongoDB** كقاعدة بيانات NoSQL
- **Mongoose** كـ ODM للتعامل مع MongoDB
- **JWT (JSON Web Tokens)** للمصادقة
- **Bcrypt** لتشفير كلمات المرور
- **Express Validator** للتحقق من البيانات
- **Express Rate Limit** للحماية من الهجمات

### هيكل المشروع:
```
back-end/
├── server.js              # نقطة البداية - إعداد Express والاتصال بـ MongoDB
├── controllers/           # منطق العمل (7 ملفات)
│   ├── authController.js   # تسجيل الدخول، التسجيل، المصادقة
│   ├── courseController.js # إدارة الدورات
│   ├── lessonController.js # إدارة الدروس
│   ├── bookController.js   # إدارة المكتبة الرقمية
│   ├── testController.js  # إدارة الاختبارات
│   ├── userController.js   # إدارة المستخدمين
│   └── notificationController.js # إدارة الإشعارات
├── models/                # نماذج البيانات (6 نماذج)
│   ├── User.js           # المستخدمون (admin, teacher, student, guest)
│   ├── Course.js         # الدورات التعليمية
│   ├── Lesson.js         # الدروس (فيديو، صوتي، نصي)
│   ├── Book.js           # الكتب الرقمية
│   ├── Test.js           # الاختبارات
│   └── Notification.js   # الإشعارات
├── routes/               # تعريف API Endpoints
│   ├── authRoutes.js     # /api/auth/*
│   ├── courseRoutes.js   # /api/courses/*
│   ├── lessonRoutes.js   # /api/lessons/*
│   ├── bookRoutes.js     # /api/books/*
│   ├── testRoutes.js     # /api/tests/*
│   ├── userRoutes.js     # /api/users/*
│   └── notificationRoutes.js # /api/notifications/*
└── middleware/           # البرمجيات الوسيطة
    ├── authMiddleware.js  # التحقق من JWT Token
    └── roleMiddleware.js  # التحقق من الصلاحيات (RBAC)
```

## كيفية حفظ المعلومات:

### 1. قاعدة البيانات MongoDB:
- **نوع قاعدة البيانات**: NoSQL Document-based
- **التخزين**: JSON Documents في Collections
- **الاتصال**: Mongoose ODM يتصل بـ MongoDB عبر connection string
- **الموقع**: محلي (localhost:27017) أو MongoDB Atlas (سحابي)

### 2. العلاقات بين البيانات:
- **User ↔ Course**: علاقة Many-to-Many (مستخدم واحد في عدة دورات، دورة واحدة لعدة مستخدمين)
  - يتم حفظها في `User.enrolledCourses[]` كمصفوفة من Objects تحتوي على `course` (ObjectId) و `progress` و `completedLessons`
  
- **Course ↔ Lesson**: علاقة One-to-Many (دورة واحدة تحتوي على عدة دروس)
  - يتم حفظها في `Course.lessons[]` كمصفوفة من ObjectIds تشير إلى Lessons
  
- **Lesson ↔ Test**: علاقة One-to-Many (درس واحد يحتوي على عدة اختبارات)
  - يتم حفظها في `Lesson.tests[]` كمصفوفة من ObjectIds
  
- **User ↔ Notification**: علاقة One-to-Many (مستخدم واحد لديه عدة إشعارات)
  - كل Notification يحتوي على `user` (ObjectId) يشير إلى User

### 3. عملية حفظ البيانات:

#### أ) عند إنشاء مستخدم جديد:
1. المستخدم يرسل `fullName`, `email`, `password`, `role`
2. النظام يتحقق من عدم وجود email مكرر
3. **Mongoose Pre-save Hook** يقوم بتشفير كلمة المرور تلقائياً باستخدام bcrypt (12 rounds)
4. يتم حفظ المستخدم في Collection `users` في MongoDB
5. يتم إنشاء JWT Token يحتوي على user ID
6. يتم إرجاع Token وبيانات المستخدم (بدون كلمة المرور)

#### ب) عند إنشاء دورة:
1. المعلم يرسل بيانات الدورة (title, description, category, type, etc.)
2. النظام يضيف `teacher: req.user.id` (ID المعلم من JWT Token)
3. يتم حفظ الدورة في Collection `courses`
4. MongoDB يقوم بإنشاء `_id` تلقائياً (ObjectId)
5. يتم إرجاع الدورة المنشأة

#### ج) عند التسجيل في دورة:
1. الطالب يرسل طلب POST إلى `/api/courses/:id/enroll`
2. النظام يتحقق من عدم التسجيل مسبقاً
3. يتم إضافة Object جديد إلى `User.enrolledCourses[]`:
   ```javascript
   {
     course: course._id,
     enrolledAt: Date.now(),
     progress: 0,
     completedLessons: [],
     completedTests: []
   }
   ```
4. يتم زيادة `Course.enrolledCount` بمقدار 1
5. يتم حفظ التغييرات في كلا النموذجين (`user.save()` و `course.save()`)

### 4. استرجاع البيانات (Querying):

#### استخدام Mongoose Queries:
- `find()`: جلب عدة مستندات
- `findById()`: جلب مستند واحد بالـ ID
- `findOne()`: جلب مستند واحد بشرط
- `populate()`: جلب البيانات المرتبطة من Collections أخرى
- `sort()`: ترتيب النتائج
- `select()`: اختيار الحقول المطلوبة فقط

#### مثال على استرجاع دورة مع دروسها:
```javascript
const course = await Course.findById(id)
  .populate('teacher', 'fullName avatar')  // جلب بيانات المعلم
  .populate({
    path: 'lessons',
    options: { sort: { order: 1 } }  // ترتيب الدروس
  });
```

## كيفية عمل النظام:

### 1. تدفق الطلب (Request Flow):

```
1. Client (Front-end) يرسل HTTP Request
   ↓
2. Express Server (server.js) يستقبل الطلب
   ↓
3. Routes (routes/*.js) يحدد المسار المناسب
   ↓
4. Middleware (middleware/*.js):
   - CORS: السماح للـ Front-end بالاتصال
   - express.json(): تحويل JSON إلى JavaScript Object
   - Rate Limiting: التحقق من عدد الطلبات
   - authMiddleware: التحقق من JWT Token (إذا كان المسار محمي)
   - roleMiddleware: التحقق من الصلاحيات (إذا لزم الأمر)
   ↓
5. Controller (controllers/*.js) ينفذ منطق العمل:
   - التحقق من البيانات
   - التفاعل مع Models
   - معالجة الأخطاء
   ↓
6. Model (models/*.js) يتفاعل مع MongoDB:
   - إنشاء/قراءة/تحديث/حذف البيانات
   ↓
7. MongoDB Database:
   - حفظ/استرجاع البيانات
   ↓
8. Response يتم إرساله للـ Client:
   - JSON Response مع success status و data
```

### 2. نظام المصادقة (Authentication):

#### تسجيل الدخول:
1. المستخدم يرسل `email` و `password`
2. النظام يبحث عن المستخدم: `User.findOne({ email }).select('+password')`
3. التحقق من كلمة المرور: `user.comparePassword(password)` (يقارن مع bcrypt)
4. التحقق من حالة المستخدم: `user.isActive === true`
5. إنشاء JWT Token: `jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })`
6. إرجاع Token وبيانات المستخدم

#### حماية المسارات:
- **authMiddleware.protect**: يتحقق من وجود Token في Header (`Authorization: Bearer <token>`)
- يفك تشفير Token ويجلب بيانات المستخدم
- يضيف `req.user` للطلب
- إذا فشل التحقق، يرسل 401 Unauthorized

### 3. نظام التفويض (Authorization):

#### Role-Based Access Control (RBAC):
- **4 أدوار**: admin, teacher, student, guest
- **admin**: صلاحيات كاملة
- **teacher**: إنشاء وإدارة الدورات والدروس
- **student**: التسجيل في الدورات، مشاهدة الدروس، حل الاختبارات
- **guest**: تصفح محدود فقط

#### استخدام roleMiddleware:
```javascript
router.post('/courses', protect, authorize('teacher', 'admin'), createCourse);
```
- `protect`: يتحقق من تسجيل الدخول
- `authorize('teacher', 'admin')`: يتحقق من أن المستخدم teacher أو admin

### 4. معالجة الأخطاء:

#### Error Handling Middleware:
- يلتقط جميع الأخطاء في النظام
- يسجل الخطأ في Console
- يرسل Response مناسب مع رسالة خطأ واضحة
- Status Code مناسب (400, 401, 403, 404, 500)

### 5. الحماية والأمان:

#### أ) Rate Limiting:
- حد أقصى 100 طلب لكل IP في 15 دقيقة
- يحمي من هجمات DDoS و Brute Force

#### ب) تشفير كلمات المرور:
- Bcrypt مع 12 salt rounds
- التشفير يحدث تلقائياً قبل الحفظ

#### ج) JWT Tokens:
- Tokens تحتوي على user ID فقط
- صالحة لمدة 7 أيام
- يتم التحقق منها في كل طلب محمي

#### د) Input Validation:
- استخدام express-validator
- التحقق من نوع البيانات، الطول، التنسيق
- منع SQL Injection و XSS

## نماذج البيانات الرئيسية:

### User Schema:
```javascript
{
  _id: ObjectId,
  fullName: String (required),
  email: String (required, unique, lowercase),
  password: String (required, minlength: 6, hashed),
  role: Enum ['admin', 'teacher', 'student', 'guest'],
  phone: String,
  avatar: String,
  enrolledCourses: [{
    course: ObjectId (ref: 'Course'),
    enrolledAt: Date,
    progress: Number (0-100),
    completedLessons: [ObjectId],
    completedTests: [{ test: ObjectId, score: Number, completedAt: Date }]
  }],
  isActive: Boolean (default: true),
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Course Schema:
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  category: Enum ['تفسير', 'حديث', 'فقه', 'عقيدة', 'سيرة', 'أخرى'],
  type: Enum ['video', 'audio', 'text'],
  thumbnail: String,
  teacher: ObjectId (ref: 'User', required),
  teacherName: String (required),
  lessons: [ObjectId] (ref: 'Lesson'),
  duration: Number (minutes),
  level: Enum ['مبتدئ', 'متوسط', 'متقدم'],
  isPublished: Boolean (default: false),
  enrolledCount: Number (default: 0),
  rating: Number (0-5),
  reviewsCount: Number,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Lesson Schema:
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  course: ObjectId (ref: 'Course', required),
  type: Enum ['video', 'audio', 'text'],
  videoUrl: String,
  audioUrl: String,
  content: String (for text lessons),
  duration: Number (minutes),
  order: Number (required, for sorting),
  thumbnail: String,
  isFree: Boolean (default: false),
  views: Number (default: 0),
  tests: [ObjectId] (ref: 'Test'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## سيناريوهات العمل:

### سيناريو 1: تسجيل مستخدم جديد
1. Front-end يرسل POST `/api/auth/register` مع بيانات المستخدم
2. express-validator يتحقق من صحة البيانات
3. النظام يتحقق من عدم وجود email مكرر
4. Mongoose Pre-save Hook يشفر كلمة المرور
5. يتم حفظ المستخدم في MongoDB
6. يتم إنشاء JWT Token
7. يتم إرجاع Token وبيانات المستخدم

### سيناريو 2: إنشاء دورة (معلم)
1. Front-end يرسل POST `/api/courses` مع Token في Header
2. authMiddleware يتحقق من Token ويضيف req.user
3. roleMiddleware يتحقق من أن المستخدم teacher أو admin
4. Controller ينشئ الدورة مع ربطها بالمعلم
5. يتم حفظ الدورة في MongoDB
6. يتم إرجاع الدورة المنشأة

### سيناريو 3: التسجيل في دورة (طالب)
1. Front-end يرسل POST `/api/courses/:id/enroll` مع Token
2. النظام يتحقق من عدم التسجيل مسبقاً
3. يتم إضافة الدورة لـ `User.enrolledCourses[]`
4. يتم زيادة `Course.enrolledCount`
5. يتم حفظ التغييرات في MongoDB
6. يتم إرجاع رسالة نجاح

### سيناريو 4: مشاهدة درس
1. Front-end يرسل GET `/api/courses/:id/playlist` مع Token
2. النظام يتحقق من تسجيل المستخدم في الدورة
3. يتم جلب الدورة مع جميع دروسها (populate)
4. يتم ترتيب الدروس حسب `order`
5. عند مشاهدة درس: يتم زيادة `Lesson.views`
6. يتم إرجاع البيانات للـ Front-end

## نقاط مهمة:

1. **Timestamps**: جميع النماذج تحتوي على `createdAt` و `updatedAt` تلقائياً
2. **Populate**: استخدام populate لجلب البيانات المرتبطة من Collections أخرى
3. **Pre-save Hooks**: استخدام hooks لتشفير كلمات المرور تلقائياً
4. **Validation**: التحقق يحدث في Routes (express-validator) و Models (Mongoose validators)
5. **Error Handling**: جميع الأخطاء يتم معالجتها وإرسال رسائل واضحة بالعربية
6. **Async/Await**: استخدام async/await للتعامل مع العمليات غير المتزامنة
7. **CORS**: مفعّل للسماح للـ Front-end بالاتصال
8. **Environment Variables**: استخدام dotenv لإدارة المتغيرات الحساسة

---

**هذا البرومبت يشرح بالتفصيل كيفية عمل Back-end وكيفية حفظ المعلومات في MongoDB**

