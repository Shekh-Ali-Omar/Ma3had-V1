# 📚 وثائق تفصيلية عن Back-end - معهد الوقف الرقمي

## 🏗️ نظرة عامة على البنية

Back-end هذا المشروع مبني باستخدام **Node.js** و **Express.js** مع قاعدة بيانات **MongoDB** باستخدام **Mongoose ODM**. النظام يتبع نمط **MVC (Model-View-Controller)** مع فصل واضح بين الطبقات.

### التقنيات المستخدمة:
- **Express.js**: إطار عمل Node.js لبناء RESTful API
- **MongoDB**: قاعدة بيانات NoSQL لتخزين البيانات
- **Mongoose**: مكتبة ODM للتعامل مع MongoDB
- **JWT (JSON Web Tokens)**: للمصادقة والتفويض
- **Bcrypt**: لتشفير كلمات المرور
- **Express Validator**: للتحقق من صحة البيانات
- **Express Rate Limit**: لحماية API من الهجمات

---

## 📁 هيكل المشروع

```
back-end/
├── server.js              # نقطة البداية - إعداد السيرفر والاتصال بقاعدة البيانات
├── controllers/           # منطق العمل (Business Logic)
│   ├── authController.js
│   ├── courseController.js
│   ├── lessonController.js
│   ├── bookController.js
│   ├── testController.js
│   ├── userController.js
│   └── notificationController.js
├── models/               # نماذج البيانات (Database Schemas)
│   ├── User.js
│   ├── Course.js
│   ├── Lesson.js
│   ├── Book.js
│   ├── Test.js
│   └── Notification.js
├── routes/               # تعريف المسارات (API Endpoints)
│   ├── authRoutes.js
│   ├── courseRoutes.js
│   ├── lessonRoutes.js
│   ├── bookRoutes.js
│   ├── testRoutes.js
│   ├── userRoutes.js
│   └── notificationRoutes.js
└── middleware/           # البرمجيات الوسيطة (Middleware)
    ├── authMiddleware.js
    └── roleMiddleware.js
```

---

## 💾 كيفية حفظ المعلومات (MongoDB)

### 1. **قاعدة البيانات MongoDB**

MongoDB هي قاعدة بيانات **NoSQL** تعمل بنظام **Document-based**، حيث يتم حفظ البيانات في شكل **JSON Documents** داخل **Collections**.

#### الاتصال بقاعدة البيانات:
```javascript
// في server.js
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
```

### 2. **النماذج (Models/Schemas)**

كل نموذج يحدد بنية البيانات التي سيتم حفظها في MongoDB:

#### مثال: نموذج المستخدم (User)
```javascript
const userSchema = new mongoose.Schema({
  fullName: String,
  email: String (unique),
  password: String (hashed),
  role: ['admin', 'teacher', 'student', 'guest'],
  enrolledCourses: [{
    course: ObjectId (reference to Course),
    enrolledAt: Date,
    progress: Number (0-100),
    completedLessons: [ObjectId],
    completedTests: [ObjectId]
  }]
}, { timestamps: true });
```

#### العلاقات بين النماذج (References):
- **User** → **Course** (Many-to-Many): المستخدم يمكنه التسجيل في عدة دورات
- **Course** → **Lesson** (One-to-Many): كل دورة تحتوي على عدة دروس
- **Lesson** → **Test** (One-to-Many): كل درس يمكن أن يحتوي على عدة اختبارات
- **User** → **Notification** (One-to-Many): كل مستخدم لديه عدة إشعارات

### 3. **كيفية حفظ البيانات**

#### أ) عند إنشاء مستخدم جديد:
```javascript
// في authController.js - register()
const user = await User.create({
  fullName,
  email,
  password,  // يتم تشفيره تلقائياً قبل الحفظ
  role: 'student'
});

// قبل الحفظ، يتم تشفير كلمة المرور تلقائياً:
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
```

#### ب) عند إنشاء دورة:
```javascript
// في courseController.js - createCourse()
const course = await Course.create({
  title,
  description,
  category,
  teacher: req.user.id,  // ID المعلم
  teacherName: req.user.fullName
});
```

#### ج) عند التسجيل في دورة:
```javascript
// في courseController.js - enrollInCourse()
// 1. إضافة الدورة لمصفوفة enrolledCourses في User
user.enrolledCourses.push({
  course: course._id,
  enrolledAt: Date.now()
});

// 2. زيادة عدد المسجلين في Course
course.enrolledCount += 1;

// 3. حفظ التغييرات
await user.save();
await course.save();
```

### 4. **استرجاع البيانات (Querying)**

#### أ) استرجاع جميع الدورات:
```javascript
const courses = await Course.find({ isPublished: true })
  .populate('teacher', 'fullName avatar')  // جلب بيانات المعلم
  .sort({ createdAt: -1 });
```

#### ب) استرجاع دورة مع دروسها:
```javascript
const course = await Course.findById(id)
  .populate('teacher')
  .populate({
    path: 'lessons',
    options: { sort: { order: 1 } }  // ترتيب حسب order
  });
```

#### ج) البحث والفلترة:
```javascript
const query = { isPublished: true };
if (category) query.category = category;
if (search) {
  query.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];
}
const courses = await Course.find(query);
```

---

## ⚙️ كيفية عمل النظام

### 1. **تدفق الطلب (Request Flow)**

```
Client Request
    ↓
Express Server (server.js)
    ↓
Routes (routes/*.js) - تحديد المسار
    ↓
Middleware (middleware/*.js) - التحقق من الصلاحيات
    ↓
Controller (controllers/*.js) - معالجة الطلب
    ↓
Model (models/*.js) - التفاعل مع قاعدة البيانات
    ↓
MongoDB Database
    ↓
Response إلى Client
```

### 2. **المصادقة والتفويض (Authentication & Authorization)**

#### أ) تسجيل الدخول:
```javascript
// 1. المستخدم يرسل email و password
// 2. البحث عن المستخدم في قاعدة البيانات
const user = await User.findOne({ email }).select('+password');

// 3. التحقق من كلمة المرور
const isMatch = await user.comparePassword(password);

// 4. إنشاء JWT Token
const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

// 5. إرسال Token للمستخدم
res.json({ success: true, token, user });
```

#### ب) حماية المسارات (Protected Routes):
```javascript
// في authMiddleware.js
exports.protect = async (req, res, next) => {
  // 1. استخراج Token من Header
  const token = req.headers.authorization.split(' ')[1];
  
  // 2. التحقق من صحة Token
  const decoded = jwt.verify(token, JWT_SECRET);
  
  // 3. جلب بيانات المستخدم
  req.user = await User.findById(decoded.id);
  
  // 4. المتابعة للخطوة التالية
  next();
};
```

#### ج) التحقق من الصلاحيات (Role-based Access):
```javascript
// في roleMiddleware.js
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'ليس لديك صلاحية' });
    }
    next();
  };
};

// الاستخدام في Routes:
router.post('/', protect, authorize('teacher', 'admin'), createCourse);
```

### 3. **معالجة الأخطاء (Error Handling)**

```javascript
// في server.js
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});
```

### 4. **حماية API (Security)**

#### أ) Rate Limiting:
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 دقيقة
  max: 100  // حد أقصى 100 طلب لكل IP
});
app.use('/api/', limiter);
```

#### ب) CORS:
```javascript
app.use(cors());  // السماح للـ Front-end بالاتصال
```

#### ج) تشفير كلمات المرور:
```javascript
// قبل الحفظ
userSchema.pre('save', async function(next) {
  this.password = await bcrypt.hash(this.password, 12);
});
```

---

## 📊 نماذج البيانات الرئيسية

### 1. **User (المستخدم)**
```javascript
{
  _id: ObjectId,
  fullName: "أحمد محمد",
  email: "ahmed@example.com",
  password: "$2a$12$hashed...",  // مشفر
  role: "student",
  phone: "0501234567",
  avatar: "url",
  enrolledCourses: [
    {
      course: ObjectId,
      enrolledAt: Date,
      progress: 45,
      completedLessons: [ObjectId],
      completedTests: [ObjectId]
    }
  ],
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. **Course (الدورة)**
```javascript
{
  _id: ObjectId,
  title: "شرح صحيح البخاري",
  description: "...",
  category: "حديث",
  type: "video",
  thumbnail: "url",
  teacher: ObjectId (reference to User),
  teacherName: "د. أحمد",
  lessons: [ObjectId],  // array of Lesson IDs
  duration: 120,  // دقائق
  level: "متوسط",
  isPublished: true,
  enrolledCount: 150,
  rating: 4.5,
  reviewsCount: 30,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. **Lesson (الدرس)**
```javascript
{
  _id: ObjectId,
  title: "الدرس الأول",
  description: "...",
  course: ObjectId (reference to Course),
  type: "video",
  videoUrl: "url",
  audioUrl: "url",
  content: "text content",
  duration: 30,
  order: 1,
  thumbnail: "url",
  isFree: false,
  views: 500,
  tests: [ObjectId],  // array of Test IDs
  createdAt: Date,
  updatedAt: Date
}
```

### 4. **Test (الاختبار)**
```javascript
{
  _id: ObjectId,
  title: "اختبار الدرس الأول",
  lesson: ObjectId,
  course: ObjectId,
  questions: [
    {
      question: "ما هو...؟",
      type: "multiple-choice",
      options: ["الخيار 1", "الخيار 2"],
      correctAnswer: "الخيار 1",
      points: 2
    }
  ],
  totalPoints: 20,
  passingScore: 60,
  timeLimit: 30,
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. **Book (الكتاب)**
```javascript
{
  _id: ObjectId,
  title: "صحيح البخاري",
  author: "الإمام البخاري",
  description: "...",
  category: "حديث",
  coverImage: "url",
  pdfUrl: "url",
  pages: 500,
  language: "ar",
  downloadCount: 1000,
  isPublished: true,
  createdAt: Date,
  updatedAt: Date
}
```

### 6. **Notification (الإشعار)**
```javascript
{
  _id: ObjectId,
  user: ObjectId (reference to User),
  title: "دورة جديدة",
  message: "تم إضافة دورة جديدة...",
  type: "course",
  link: "/course/123",
  isRead: false,
  readAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔄 سيناريوهات العمل الرئيسية

### 1. **تسجيل مستخدم جديد**
```
1. المستخدم يملأ نموذج التسجيل
2. Front-end يرسل POST /api/auth/register
3. التحقق من صحة البيانات (express-validator)
4. التحقق من عدم وجود email مكرر
5. تشفير كلمة المرور (bcrypt)
6. حفظ المستخدم في MongoDB
7. إنشاء JWT Token
8. إرسال Token وبيانات المستخدم للـ Front-end
```

### 2. **تسجيل الدخول**
```
1. المستخدم يدخل email و password
2. Front-end يرسل POST /api/auth/login
3. البحث عن المستخدم في MongoDB
4. التحقق من كلمة المرور (bcrypt.compare)
5. التحقق من حالة المستخدم (isActive)
6. إنشاء JWT Token
7. إرسال Token وبيانات المستخدم
8. Front-end يحفظ Token في localStorage
```

### 3. **إنشاء دورة جديدة (معلم)**
```
1. المعلم يملأ نموذج إنشاء الدورة
2. Front-end يرسل POST /api/courses مع Token في Header
3. authMiddleware يتحقق من Token
4. roleMiddleware يتحقق من أن المستخدم teacher أو admin
5. courseController.createCourse() ينشئ الدورة
6. حفظ الدورة في MongoDB مع ربطها بالمعلم
7. إرسال الدورة المنشأة للـ Front-end
```

### 4. **التسجيل في دورة (طالب)**
```
1. الطالب ينقر على "التسجيل في الدورة"
2. Front-end يرسل POST /api/courses/:id/enroll مع Token
3. authMiddleware يتحقق من Token
4. التحقق من عدم التسجيل مسبقاً
5. إضافة الدورة لمصفوفة enrolledCourses في User
6. زيادة enrolledCount في Course
7. حفظ التغييرات في MongoDB
8. إرسال رسالة نجاح
```

### 5. **مشاهدة درس**
```
1. الطالب يفتح صفحة الدورة
2. Front-end يرسل GET /api/courses/:id/playlist مع Token
3. التحقق من تسجيل الطالب في الدورة
4. جلب الدورة مع جميع دروسها (populate)
5. ترتيب الدروس حسب order
6. إرسال البيانات للـ Front-end
7. عند مشاهدة درس: زيادة views في Lesson
```

### 6. **إكمال اختبار**
```
1. الطالب يجيب على الأسئلة
2. Front-end يرسل POST /api/tests/:id/submit مع الإجابات
3. التحقق من تسجيل الطالب في الدورة
4. حساب النقاط (score)
5. حفظ النتيجة في User.enrolledCourses[].completedTests
6. تحديث progress في enrolledCourses
7. إرسال النتيجة للطالب
```

---

## 🔐 الأمان والحماية

### 1. **تشفير كلمات المرور**
- استخدام **bcrypt** مع **salt rounds = 12**
- التشفير يحدث تلقائياً قبل الحفظ

### 2. **JWT Tokens**
- Tokens صالحة لمدة **7 أيام**
- تحتوي على **user ID** فقط
- يتم التحقق منها في كل طلب محمي

### 3. **Rate Limiting**
- حد أقصى **100 طلب** لكل IP في **15 دقيقة**
- يحمي من هجمات DDoS

### 4. **Input Validation**
- استخدام **express-validator** للتحقق من البيانات
- منع SQL Injection و XSS

### 5. **Role-based Access Control**
- 4 أدوار: admin, teacher, student, guest
- كل مسار محمي حسب الدور المطلوب

---

## 📡 API Endpoints الرئيسية

### Authentication
- `POST /api/auth/register` - تسجيل مستخدم جديد
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/me` - الحصول على بيانات المستخدم الحالي
- `POST /api/auth/forgot-password` - نسيان كلمة المرور

### Courses
- `GET /api/courses` - جلب جميع الدورات (public)
- `GET /api/courses/:id` - جلب دورة محددة (public)
- `POST /api/courses` - إنشاء دورة (teacher/admin)
- `PUT /api/courses/:id` - تحديث دورة (teacher/admin)
- `DELETE /api/courses/:id` - حذف دورة (teacher/admin)
- `POST /api/courses/:id/enroll` - التسجيل في دورة (student)
- `GET /api/courses/:id/playlist` - جلب قائمة الدروس (student)

### Lessons
- `GET /api/lessons` - جلب جميع الدروس
- `GET /api/lessons/:id` - جلب درس محدد
- `POST /api/lessons` - إنشاء درس (teacher/admin)
- `POST /api/lessons/:id/complete` - إكمال درس (student)

### Tests
- `GET /api/tests/lesson/:lessonId` - جلب اختبارات درس
- `GET /api/tests/:id` - جلب اختبار محدد
- `POST /api/tests/:id/submit` - تقديم اختبار (student)

### Books
- `GET /api/books` - جلب جميع الكتب
- `GET /api/books/:id` - جلب كتاب محدد
- `POST /api/books/:id/download` - تحميل كتاب

### Users
- `GET /api/users/profile` - الملف الشخصي
- `GET /api/users/progress` - التقدم في الدورات
- `GET /api/users/notifications` - الإشعارات

---

## 🚀 تشغيل النظام

### 1. **إعداد البيئة**
```bash
# تثبيت الحزم
npm install

# إنشاء ملف .env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ma3had
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

### 2. **تشغيل السيرفر**
```bash
# Development mode (مع nodemon)
npm run dev

# Production mode
npm start
```

### 3. **الاتصال بقاعدة البيانات**
- السيرفر يتصل تلقائياً بـ MongoDB عند البدء
- في حالة فشل الاتصال، السيرفر يتوقف

---

## 📝 ملاحظات مهمة

1. **Timestamps**: جميع النماذج تحتوي على `createdAt` و `updatedAt` تلقائياً
2. **Populate**: استخدام populate لجلب البيانات المرتبطة من Collections أخرى
3. **Validation**: التحقق من البيانات يحدث في Routes و Models
4. **Error Handling**: جميع الأخطاء يتم معالجتها وإرسال رسائل واضحة
5. **Async/Await**: استخدام async/await للتعامل مع العمليات غير المتزامنة

---

## 🔄 التحديثات المستقبلية

- [ ] إضافة نظام إرسال الإيميلات (Nodemailer)
- [ ] إضافة رفع الملفات (Multer)
- [ ] إضافة نظام التقييمات والمراجعات
- [ ] إضافة نظام الشهادات
- [ ] إضافة نظام الدفع
- [ ] إضافة WebSocket للبث المباشر

---

**تم إنشاء هذه الوثائق لتوضيح كيفية عمل Back-end بشكل تفصيلي**

