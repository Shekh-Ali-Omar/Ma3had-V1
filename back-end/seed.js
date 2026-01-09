const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Book = require('./models/Book');
const Test = require('./models/Test');
const Notification = require('./models/Notification');

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ma3had';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB');
  seedDatabase();
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

async function seedDatabase() {
  try {
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    await Book.deleteMany({});
    await Test.deleteMany({});
    await Notification.deleteMany({});
    console.log('✅ Database cleared');

    // Create Users
    console.log('👥 Creating users...');
    const users = await createUsers();
    console.log(`✅ Created ${users.length} users`);

    // Create Books
    console.log('📚 Creating books...');
    const books = await createBooks();
    console.log(`✅ Created ${books.length} books`);

    // Create Courses
    console.log('📖 Creating courses...');
    const courses = await createCourses(users);
    console.log(`✅ Created ${courses.length} courses`);

    // Create Lessons
    console.log('🎓 Creating lessons...');
    const lessons = await createLessons(courses);
    console.log(`✅ Created ${lessons.length} lessons`);

    // Create Tests
    console.log('📝 Creating tests...');
    const tests = await createTests(lessons, courses);
    console.log(`✅ Created ${tests.length} tests`);

    // Enroll students in courses
    console.log('📝 Enrolling students in courses...');
    await enrollStudents(users, courses, lessons);
    console.log('✅ Students enrolled');

    // Create Notifications
    console.log('🔔 Creating notifications...');
    await createNotifications(users, courses);
    console.log('✅ Notifications created');

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Books: ${books.length}`);
    console.log(`   - Courses: ${courses.length}`);
    console.log(`   - Lessons: ${lessons.length}`);
    console.log(`   - Tests: ${tests.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

async function createUsers() {
  const usersData = [
    // Admin
    {
      fullName: 'أحمد بن محمد السديس',
      email: 'admin@alwaqf.org',
      password: 'admin123',
      role: 'admin',
      phone: '+966501234567',
      isActive: true
    },
    // Teachers
    {
      fullName: 'د. إبراهيم الدوسري',
      email: 'ibrahim@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966502345678',
      isActive: true
    },
    {
      fullName: 'د. خالد المحسن',
      email: 'khalid@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966503456789',
      isActive: true
    },
    {
      fullName: 'د. عبدالله القحطاني',
      email: 'abdullah@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966504567890',
      isActive: true
    },
    {
      fullName: 'د. عبدالرحمن السديس',
      email: 'abdulrahman@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966505678901',
      isActive: true
    },
    {
      fullName: 'د. محمد السعيدي',
      email: 'mohammed@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966506789012',
      isActive: true
    },
    {
      fullName: 'د. فهد السلمي',
      email: 'fahad@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966507890123',
      isActive: true
    },
    {
      fullName: 'د. عبدالرحمن الخالدي',
      email: 'khalidi@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966508901234',
      isActive: true
    },
    {
      fullName: 'د. أحمد المنصوري',
      email: 'mansouri@alwaqf.org',
      password: 'teacher123',
      role: 'teacher',
      phone: '+966509012345',
      isActive: true
    },
    // Students
    {
      fullName: 'محمد بن أحمد',
      email: 'mohammed.student@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966501111111',
      isActive: true
    },
    {
      fullName: 'فاطمة علي',
      email: 'fatima@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966502222222',
      isActive: true
    },
    {
      fullName: 'خالد سعيد',
      email: 'khalid.student@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966503333333',
      isActive: true
    },
    {
      fullName: 'سارة محمد',
      email: 'sara@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966504444444',
      isActive: true
    },
    {
      fullName: 'عمر حسن',
      email: 'omar@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966505555555',
      isActive: true
    },
    {
      fullName: 'نورا عبدالله',
      email: 'nora@example.com',
      password: 'student123',
      role: 'student',
      phone: '+966506666666',
      isActive: true
    }
  ];

  const users = await User.insertMany(usersData);
  return users;
}

async function createBooks() {
  const booksData = [
    {
      title: 'صحيح البخاري',
      author: 'الإمام محمد بن إسماعيل البخاري',
      description: 'أصح كتاب بعد كتاب الله تعالى، جمع فيه الإمام البخاري الأحاديث الصحيحة المتصلة',
      category: 'حديث',
      pdfUrl: 'https://example.com/books/sahih-bukhari.pdf',
      pages: 3500,
      language: 'ar',
      downloadCount: 15234,
      isPublished: true
    },
    {
      title: 'صحيح مسلم',
      author: 'الإمام مسلم بن الحجاج النيسابوري',
      description: 'ثاني أصح كتاب بعد صحيح البخاري، جمع فيه الإمام مسلم الأحاديث الصحيحة',
      category: 'حديث',
      pdfUrl: 'https://example.com/books/sahih-muslim.pdf',
      pages: 2800,
      language: 'ar',
      downloadCount: 12456,
      isPublished: true
    },
    {
      title: 'تفسير ابن كثير',
      author: 'الإمام إسماعيل بن عمر بن كثير',
      description: 'من أشهر كتب التفسير وأكثرها اعتماداً، يعتمد على التفسير بالمأثور',
      category: 'تفسير',
      pdfUrl: 'https://example.com/books/tafsir-ibn-kathir.pdf',
      pages: 4500,
      language: 'ar',
      downloadCount: 18900,
      isPublished: true
    },
    {
      title: 'فتح الباري',
      author: 'الإمام ابن حجر العسقلاني',
      description: 'شرح صحيح البخاري، من أعظم شروح الحديث وأشملها',
      category: 'حديث',
      pdfUrl: 'https://example.com/books/fath-al-bari.pdf',
      pages: 12000,
      language: 'ar',
      downloadCount: 8900,
      isPublished: true
    },
    {
      title: 'البداية والنهاية',
      author: 'الإمام ابن كثير',
      description: 'كتاب تاريخي ضخم يغطي تاريخ العالم من بداية الخليقة',
      category: 'تاريخ',
      pdfUrl: 'https://example.com/books/al-bidaya-wa-nihaya.pdf',
      pages: 8000,
      language: 'ar',
      downloadCount: 5600,
      isPublished: true
    },
    {
      title: 'رياض الصالحين',
      author: 'الإمام النووي',
      description: 'كتاب في الأخلاق والآداب الإسلامية، جمع فيه أحاديث صحيحة',
      category: 'أدب',
      pdfUrl: 'https://example.com/books/riyad-al-saliheen.pdf',
      pages: 600,
      language: 'ar',
      downloadCount: 23400,
      isPublished: true
    },
    {
      title: 'الأربعون النووية',
      author: 'الإمام النووي',
      description: 'أربعون حديثاً نبوياً شريفاً في أصول الدين',
      category: 'حديث',
      pdfUrl: 'https://example.com/books/arbaeen-nawawi.pdf',
      pages: 150,
      language: 'ar',
      downloadCount: 45600,
      isPublished: true
    },
    {
      title: 'بلوغ المرام',
      author: 'الإمام ابن حجر العسقلاني',
      description: 'كتاب في الأحاديث الفقهية، مرتب على أبواب الفقه',
      category: 'فقه',
      pdfUrl: 'https://example.com/books/bulugh-al-maram.pdf',
      pages: 400,
      language: 'ar',
      downloadCount: 17800,
      isPublished: true
    },
    {
      title: 'السيرة النبوية',
      author: 'ابن هشام',
      description: 'أشهر كتاب في سيرة النبي محمد صلى الله عليه وسلم',
      category: 'سيرة',
      pdfUrl: 'https://example.com/books/seerah-ibn-hisham.pdf',
      pages: 2000,
      language: 'ar',
      downloadCount: 12300,
      isPublished: true
    },
    {
      title: 'العقيدة الطحاوية',
      author: 'الإمام أبو جعفر الطحاوي',
      description: 'كتاب في العقيدة الإسلامية على مذهب أهل السنة والجماعة',
      category: 'عقيدة',
      pdfUrl: 'https://example.com/books/aqeeda-tahawiya.pdf',
      pages: 200,
      language: 'ar',
      downloadCount: 9800,
      isPublished: true
    }
  ];

  const books = await Book.insertMany(booksData);
  return books;
}

async function createCourses(users) {
  const teachers = users.filter(u => u.role === 'teacher');
  
  // Check if we have enough teachers
  if (teachers.length === 0) {
    throw new Error('No teachers found! Cannot create courses.');
  }
  
  // Helper function to safely get teacher by index (with modulo for cycling)
  const getTeacher = (index) => {
    return teachers[index % teachers.length];
  };
  
  const coursesData = [
    {
      title: 'شرح صحيح البخاري - كتاب الطهارة',
      description: 'شرح تفصيلي لكتاب الطهارة من صحيح الإمام البخاري، مع بيان الأحكام الفقهية المستنبطة من الأحاديث النبوية الشريفة',
      category: 'حديث',
      type: 'video',
      teacher: getTeacher(0)._id,
      teacherName: getTeacher(0).fullName,
      level: 'متوسط',
      isPublished: true,
      enrolledCount: 245,
      rating: 4.8,
      reviewsCount: 89
    },
    {
      title: 'شرح صحيح مسلم - كتاب الإيمان',
      description: 'شرح كتاب الإيمان من صحيح الإمام مسلم، مع بيان المسائل العقدية والأحكام المستنبطة من الأحاديث',
      category: 'عقيدة',
      type: 'video',
      teacher: getTeacher(3)._id,
      teacherName: getTeacher(3).fullName,
      level: 'متوسط',
      isPublished: true,
      enrolledCount: 189,
      rating: 4.7,
      reviewsCount: 67
    },
    {
      title: 'تفسير سورة البقرة',
      description: 'تفسير شامل لسورة البقرة، أطول سور القرآن الكريم، مع بيان المعاني والأحكام والعبر',
      category: 'تفسير',
      type: 'video',
      teacher: getTeacher(1)._id,
      teacherName: getTeacher(1).fullName,
      level: 'متقدم',
      isPublished: true,
      enrolledCount: 312,
      rating: 4.9,
      reviewsCount: 124
    },
    {
      title: 'شرح منظومة البيقونية',
      description: 'شرح منظومة البيقونية في علم مصطلح الحديث، مع التطبيق على نماذج من الأحاديث النبوية',
      category: 'حديث',
      type: 'video',
      teacher: getTeacher(2)._id,
      teacherName: getTeacher(2).fullName,
      level: 'مبتدئ',
      isPublished: true,
      enrolledCount: 156,
      rating: 4.6,
      reviewsCount: 45
    },
    {
      title: 'أصول الفقه - مباحث الأدلة',
      description: 'محاضرة في أصول الفقه تتناول مباحث الأدلة المتفق عليها والمختلف فيها، مع ذكر أمثلة تطبيقية',
      category: 'فقه',
      type: 'video',
      teacher: getTeacher(6)._id,
      teacherName: getTeacher(6).fullName,
      level: 'متقدم',
      isPublished: true,
      enrolledCount: 98,
      rating: 4.5,
      reviewsCount: 32
    },
    {
      title: 'شرح متن الأخضري',
      description: 'شرح متن الأخضري في الفقه المالكي، مع بيان الأحكام والمسائل الفقهية',
      category: 'فقه',
      type: 'video',
      teacher: getTeacher(7)._id,
      teacherName: getTeacher(7).fullName,
      level: 'مبتدئ',
      isPublished: true,
      enrolledCount: 201,
      rating: 4.7,
      reviewsCount: 78
    },
    {
      title: 'شرح الحكم العطائية',
      description: 'شرح الحكم العطائية في التصوف والتزكية، مع بيان المعاني الروحية والأخلاقية',
      category: 'أخرى',
      type: 'audio',
      teacher: getTeacher(8)._id,
      teacherName: getTeacher(8).fullName,
      level: 'متوسط',
      isPublished: true,
      enrolledCount: 134,
      rating: 4.6,
      reviewsCount: 56
    },
    {
      title: 'مجلس تفسير - سورة الكهف',
      description: 'تفسير آيات من سورة الكهف، مع بيان المعاني والعبر والأحكام المستفادة',
      category: 'تفسير',
      type: 'video',
      teacher: getTeacher(1)._id,
      teacherName: getTeacher(1).fullName,
      level: 'متوسط',
      isPublished: true,
      enrolledCount: 278,
      rating: 4.8,
      reviewsCount: 95
    },
    {
      title: 'السيرة النبوية - من المولد إلى الهجرة',
      description: 'شرح تفصيلي لسيرة النبي محمد صلى الله عليه وسلم من مولده إلى هجرته إلى المدينة',
      category: 'سيرة',
      type: 'video',
      teacher: getTeacher(4)._id,
      teacherName: getTeacher(4).fullName,
      level: 'مبتدئ',
      isPublished: true,
      enrolledCount: 167,
      rating: 4.7,
      reviewsCount: 61
    },
    {
      title: 'العقيدة الإسلامية - أركان الإيمان',
      description: 'شرح أركان الإيمان الستة بالتفصيل، مع بيان الأدلة من القرآن والسنة',
      category: 'عقيدة',
      type: 'video',
      teacher: getTeacher(5)._id,
      teacherName: getTeacher(5).fullName,
      level: 'مبتدئ',
      isPublished: true,
      enrolledCount: 223,
      rating: 4.8,
      reviewsCount: 82
    }
  ];

  console.log(`   Found ${teachers.length} teachers`);
  const courses = await Course.insertMany(coursesData);
  return courses;
}

async function createLessons(courses) {
  const lessons = [];
  
  for (const course of courses) {
    const lessonCount = Math.floor(Math.random() * 8) + 5; // 5-12 lessons per course
    let totalDuration = 0;
    
    for (let i = 0; i < lessonCount; i++) {
      const duration = Math.floor(Math.random() * 45) + 15; // 15-60 minutes
      totalDuration += duration;
      
      const lessonData = {
        title: `الدرس ${i + 1}: ${getLessonTitle(course.category, i + 1)}`,
        description: `شرح تفصيلي للدرس ${i + 1} من دورة ${course.title}`,
        course: course._id,
        type: course.type,
        videoUrl: course.type === 'video' ? `https://example.com/videos/${course._id}/lesson-${i + 1}.mp4` : '',
        audioUrl: course.type === 'audio' ? `https://example.com/audio/${course._id}/lesson-${i + 1}.mp3` : '',
        content: course.type === 'text' ? `محتوى نصي للدرس ${i + 1}` : '',
        duration: duration,
        order: i + 1,
        isFree: i === 0, // First lesson is free
        views: Math.floor(Math.random() * 500) + 50
      };
      
      const lesson = await Lesson.create(lessonData);
      lessons.push(lesson);
      
      // Update course lessons array
      course.lessons.push(lesson._id);
    }
    
    // Update course duration
    course.duration = totalDuration;
    await course.save();
  }
  
  return lessons;
}

function getLessonTitle(category, lessonNum) {
  const titles = {
    'حديث': ['مقدمة في علم الحديث', 'أنواع الحديث', 'شروط صحة الحديث', 'أقسام الحديث', 'رواة الحديث'],
    'تفسير': ['مقدمة في التفسير', 'أسباب النزول', 'المكي والمدني', 'التفسير بالمأثور', 'التفسير بالرأي'],
    'فقه': ['مقدمة في الفقه', 'أصول الفقه', 'المذاهب الفقهية', 'الاجتهاد والتقليد', 'المصادر الفقهية'],
    'عقيدة': ['مقدمة في العقيدة', 'أركان الإيمان', 'أسماء الله وصفاته', 'القدر', 'الإيمان باليوم الآخر'],
    'سيرة': ['مولد النبي', 'نشأة النبي', 'البعثة', 'الهجرة', 'الفتح'],
    'أخرى': ['مقدمة', 'الأساسيات', 'التطبيق العملي', 'الخلاصة', 'المراجعة']
  };
  
  const categoryTitles = titles[category] || titles['أخرى'];
  return categoryTitles[(lessonNum - 1) % categoryTitles.length];
}

async function createTests(lessons, courses) {
  const tests = [];
  
  // Create tests for some lessons (not all)
  for (let i = 0; i < Math.min(lessons.length, 15); i++) {
    const lesson = lessons[i];
    const course = courses.find(c => c._id.toString() === lesson.course.toString());
    
    const questions = [
      {
        question: `ما هو موضوع الدرس ${lesson.order}؟`,
        type: 'multiple-choice',
        options: ['الخيار الأول', 'الخيار الثاني', 'الخيار الثالث', 'الخيار الرابع'],
        correctAnswer: 'الخيار الأول',
        points: 2
      },
      {
        question: `هل الدرس ${lesson.order} يشرح أساسيات ${course.category}؟`,
        type: 'true-false',
        options: ['صحيح', 'خطأ'],
        correctAnswer: 'صحيح',
        points: 1
      },
      {
        question: `اشرح باختصار ما تعلمته من الدرس ${lesson.order}`,
        type: 'essay',
        options: [],
        correctAnswer: 'إجابة نموذجية',
        points: 5
      }
    ];
    
    const testData = {
      title: `اختبار الدرس ${lesson.order}`,
      lesson: lesson._id,
      course: course._id,
      questions: questions,
      passingScore: 60,
      timeLimit: 30,
      isActive: true
    };
    
    const test = await Test.create(testData);
    tests.push(test);
    
    // Add test to lesson
    lesson.tests.push(test._id);
    await lesson.save();
  }
  
  return tests;
}

async function enrollStudents(users, courses, lessons) {
  const students = users.filter(u => u.role === 'student');
  
  for (const student of students) {
    // Each student enrolls in 2-4 random courses
    const enrolledCount = Math.floor(Math.random() * 3) + 2;
    const shuffledCourses = courses.sort(() => 0.5 - Math.random());
    const enrolledCourses = shuffledCourses.slice(0, enrolledCount);
    
    for (const course of enrolledCourses) {
      const courseLessons = lessons.filter(l => l.course.toString() === course._id.toString());
      const completedLessonsCount = Math.floor(Math.random() * courseLessons.length);
      const completedLessons = courseLessons.slice(0, completedLessonsCount).map(l => l._id);
      
      const progress = courseLessons.length > 0 
        ? Math.round((completedLessonsCount / courseLessons.length) * 100)
        : 0;
      
      student.enrolledCourses.push({
        course: course._id,
        enrolledAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date in last 30 days
        progress: progress,
        completedLessons: completedLessons
      });
      
      // Update course enrolled count
      course.enrolledCount += 1;
      await course.save();
    }
    
    await student.save();
  }
}

async function createNotifications(users, courses) {
  const notifications = [];
  
  for (const user of users) {
    // Create 2-5 notifications per user
    const notificationCount = Math.floor(Math.random() * 4) + 2;
    
    for (let i = 0; i < notificationCount; i++) {
      const types = ['info', 'success', 'course', 'general'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      let title, message, link;
      
      if (type === 'course') {
        const course = courses[Math.floor(Math.random() * courses.length)];
        title = 'دورة جديدة متاحة';
        message = `تم إضافة دورة جديدة: ${course.title}`;
        link = `/course/${course._id}`;
      } else if (type === 'success') {
        title = 'تم إكمال الدرس';
        message = 'تهانينا! لقد أكملت درساً جديداً';
        link = '/progress';
      } else {
        title = 'إشعار عام';
        message = 'هذا إشعار عام من المعهد';
        link = '/';
      }
      
      const notificationData = {
        user: user._id,
        title: title,
        message: message,
        type: type,
        link: link,
        isRead: Math.random() > 0.5 // Random read status
      };
      
      const notification = await Notification.create(notificationData);
      notifications.push(notification);
    }
  }
  
  return notifications;
}

