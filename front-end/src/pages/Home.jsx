import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiBook, FiVideo, FiHeadphones, FiUsers, FiAward, FiGlobe, FiCalendar, FiClock, FiDownload, FiSearch } from 'react-icons/fi';
import CardLesson from '../components/CardLesson';
import CardTestimonial from '../components/CardTestimonial';
import Counter from '../components/Counter';
import api from '../services/api';

const Home = () => {
  const [featuredLessons, setFeaturedLessons] = useState([]);
  const [testimonials] = useState([
    {
      name: 'أحمد محمد',
      role: 'طالب',
      text: 'معهد رائع يقدم محتوى تعليمي ممتاز. استفدت كثيراً من الدورات المقدمة.',
      rating: 5
    },
    {
      name: 'فاطمة علي',
      role: 'طالبة',
      text: 'الشيوخ متمكنون والمحتوى منظم بشكل احترافي. أنصح الجميع بالانضمام.',
      rating: 5
    },
    {
      name: 'خالد سعيد',
      role: 'طالب',
      text: 'تجربة تعليمية ممتازة. المكتبة الرقمية غنية والمواد متاحة بسهولة.',
      rating: 4
    }
  ]);

  const [upcomingBroadcasts] = useState([
    {
      id: 1,
      title: 'شرح كتاب الطهارة من صحيح البخاري',
      teacher: 'د. إبراهيم الدوسري',
      date: 'الاثنين، ٢١ أبريل',
      time: '٦:٠٠ م',
      description: 'شرح تفصيلي لكتاب الطهارة من صحيح الإمام البخاري، مع بيان الأحكام الفقهية المستنبطة.'
    },
    {
      id: 2,
      title: 'مجلس تفسير - سورة الكهف',
      teacher: 'د. خالد المحسن',
      date: 'الأربعاء، ٢٣ أبريل',
      time: '٨:٠٠ م',
      description: 'تفسير آيات من سورة الكهف، مع بيان المعاني والعبر والأحكام المستفادة.'
    },
    {
      id: 3,
      title: 'شرح منظومة البيقونية',
      teacher: 'د. عبدالله القحطاني',
      date: 'الجمعة، ٢٥ أبريل',
      time: '٧:٣٠ م',
      description: 'شرح منظومة البيقونية في علم مصطلح الحديث، مع التطبيق على نماذج من الأحاديث النبوية.'
    },
    {
      id: 4,
      title: 'أصول الفقه - مباحث الأدلة',
      teacher: 'د. فهد السلمي',
      date: 'الاثنين، ٢٨ أبريل',
      time: '٦:٣٠ م',
      description: 'محاضرة في أصول الفقه تتناول مباحث الأدلة المتفق عليها والمختلف فيها، مع ذكر أمثلة...'
    }
  ]);

  useEffect(() => {
    const fetchFeaturedLessons = async () => {
      try {
        const response = await api.get('/courses?limit=3');
        setFeaturedLessons(response.data.courses || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    };
    fetchFeaturedLessons();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white py-24 md:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <h1 className="font-heading text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              معهد الوقف الرقمي
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-100 leading-relaxed font-medium">
              بوابتك إلى العلوم الشرعية بأسلوب معاصر، نقدم دروساً في الفقه والتفسير والتزكية والإقراء واللغة العربية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses" className="btn-secondary text-lg px-10 py-4 font-bold">
                استعرض الدروس
              </Link>
              <Link to="/live" className="btn-outline bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-10 py-4 font-bold">
                البث المباشر
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card p-8 text-center group hover:border-primary transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FiPlay className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">البث المباشر</h3>
              <p className="text-gray-600 leading-relaxed">تابع دروسنا وفعالياتنا مباشرة أثناء بثها من خلال منصتنا</p>
            </div>
            <div className="card p-8 text-center group hover:border-secondary transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary-dark rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FiBook className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">مكتبة رقمية</h3>
              <p className="text-gray-600 leading-relaxed">اطلع على مجموعة واسعة من الكتب والمراجع الرقمية الموثوقة</p>
            </div>
            <div className="card p-8 text-center group hover:border-primary transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FiVideo className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">دروس مرئية</h3>
              <p className="text-gray-600 leading-relaxed">شاهد الدروس المرئية عالية الجودة مقدمة من أساتذة متخصصين</p>
            </div>
            <div className="card p-8 text-center group hover:border-secondary transition-all duration-300" data-aos="fade-up" data-aos-delay="400">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary-dark rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FiHeadphones className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">دروس صوتية</h3>
              <p className="text-gray-600 leading-relaxed">استمع إلى دروسنا الصوتية المميزة في مختلف المجالات الشرعية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="section-title">
              انتشارنا حول العالم
            </h2>
            <p className="section-subtitle">
              يصل معهد الوقف الرقمي إلى طلاب العلم في جميع أنحاء العالم
            </p>
          </div>
          <div className="flex justify-center" data-aos="zoom-in">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary-dark rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
              <FiGlobe className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title">
              دروس مختارة
            </h2>
            <p className="section-subtitle">تصفح مجموعة من أحدث وأهم الدروس في المعهد</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredLessons.map((course, index) => (
              <div key={course._id} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="card group">
                  <div className="relative overflow-hidden rounded-t-2xl">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-primary via-primary-light to-primary-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <FiPlay className="w-12 h-12 text-white" />
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="px-4 py-1.5 bg-gradient-to-r from-primary to-primary-light text-white rounded-full text-xs font-bold shadow-md inline-block">
                        {course.category}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-5 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <Link
                        to={`/course/${course._id}`}
                        className="text-primary hover:text-primary-dark font-bold flex items-center space-x-2 space-x-reverse group"
                      >
                        <span>عرض الدورة</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </Link>
                      {course.enrolledCount > 0 && (
                        <span className="text-sm text-secondary font-semibold">
                          {course.enrolledCount} طالب
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title">
              آراء المستفيدين
            </h2>
            <p className="section-subtitle">نفتخر بخدمة طلاب العلم ونسعى دائماً لتطوير منصتنا لتقديم تجربة تعليمية مميزة</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <CardTestimonial testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Broadcast Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title">
              البث المباشر
            </h2>
            <p className="section-subtitle">تابع الدروس والمحاضرات مباشرةً أثناء بثها</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Current Broadcast */}
            <div className="lg:col-span-2" data-aos="fade-up">
              <div className="card">
                <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 aspect-video rounded-t-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-6 left-6 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2 space-x-reverse shadow-lg">
                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
                    <span>بث مباشر</span>
                  </div>
                  <div className="text-center text-white relative z-10">
                    <div className="w-24 h-24 bg-white bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                      <FiPlay className="w-14 h-14 text-white" />
                    </div>
                    <p className="text-xl font-bold">انقر لمشاهدة البث المباشر</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-2xl font-bold mb-3 text-gray-900">شرح صحيح مسلم - كتاب الإيمان</h3>
                  <p className="text-gray-600 mb-5 leading-relaxed">
                    يتناول الدرس شرح كتاب الإيمان من صحيح الإمام مسلم، مع بيان المسائل العقدية والأحكام المستنبطة من الأحاديث.
                  </p>
                  <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-100">
                    <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                      <span className="font-bold">مع: د. عبدالرحمن السديس</span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center space-x-1 space-x-reverse">
                      <FiClock className="w-4 h-4" />
                      <span>البث مستمر منذ 45 دقيقة</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Link to="/live" className="btn-primary flex-1 text-center">
                      مشاهدة البث
                    </Link>
                    <button className="btn-outline flex-1 border-secondary text-secondary hover:bg-secondary hover:text-white">
                      تنزيل المذكرة
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Broadcasts */}
            <div data-aos="fade-up" data-aos-delay="100">
              <h3 className="font-heading text-2xl font-bold mb-6">البث القادم</h3>
              <div className="space-y-4">
                {upcomingBroadcasts.map((broadcast) => (
                  <div key={broadcast.id} className="card p-5 hover:border-primary transition-all duration-300">
                    <div className="flex items-start space-x-4 space-x-reverse mb-4">
                      <div className="bg-gradient-to-br from-primary to-primary-light rounded-xl p-3 shadow-md flex-shrink-0">
                        <FiPlay className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 space-x-reverse mb-2">
                          <FiCalendar className="w-4 h-4 text-secondary" />
                          <span className="text-xs text-gray-600 font-semibold">
                            {broadcast.date} في {broadcast.time}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-gray-900 mb-2 text-sm line-clamp-2">{broadcast.title}</h4>
                        <p className="text-xs text-secondary font-semibold mb-2">{broadcast.teacher}</p>
                        <p className="text-xs text-gray-500 mb-4 line-clamp-2 leading-relaxed">{broadcast.description}</p>
                        <div className="flex gap-2">
                          <button className="text-xs px-4 py-1.5 bg-gradient-to-r from-primary to-primary-light text-white rounded-full transition-all duration-300 hover:shadow-md font-semibold">
                            تذكيرني
                          </button>
                          <button className="text-xs px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-all duration-300 font-semibold">
                            إضافة للتقويم
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="card p-8" data-aos="fade-up">
            <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-primary">
              <h3 className="font-heading text-3xl font-bold text-gray-900">جدول البث الأسبوعي</h3>
              <h4 className="font-heading text-lg text-gray-600 font-semibold">المحاضرات الأسبوعية</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <th className="text-right py-5 px-6 font-heading font-bold text-gray-900">اليوم</th>
                    <th className="text-right py-5 px-6 font-heading font-bold text-gray-900">الوقت</th>
                    <th className="text-right py-5 px-6 font-heading font-bold text-gray-900">عنوان الدرس</th>
                    <th className="text-right py-5 px-6 font-heading font-bold text-gray-900">المدرس</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 cursor-pointer">
                    <td className="py-5 px-6 font-semibold">الأحد</td>
                    <td className="py-5 px-6">بعد صلاة المغرب</td>
                    <td className="py-5 px-6 font-medium">شرح صحيح مسلم</td>
                    <td className="py-5 px-6 text-secondary font-semibold">د. عبدالرحمن السديس</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 cursor-pointer">
                    <td className="py-5 px-6 font-semibold">الاثنين</td>
                    <td className="py-5 px-6">بعد صلاة العصر</td>
                    <td className="py-5 px-6 font-medium">شرح منظومة البيقونية</td>
                    <td className="py-5 px-6 text-secondary font-semibold">د. عبدالله القحطاني</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 cursor-pointer">
                    <td className="py-5 px-6 font-semibold">الثلاثاء</td>
                    <td className="py-5 px-6">بعد صلاة المغرب</td>
                    <td className="py-5 px-6 font-medium">تفسير سورة البقرة</td>
                    <td className="py-5 px-6 text-secondary font-semibold">د. محمد السعيدي</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 cursor-pointer">
                    <td className="py-5 px-6 font-semibold">الأربعاء</td>
                    <td className="py-5 px-6">بعد صلاة العشاء</td>
                    <td className="py-5 px-6 font-medium">شرح متن الأخضري</td>
                    <td className="py-5 px-6 text-secondary font-semibold">د. عبدالرحمن الخالدي</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 cursor-pointer">
                    <td className="py-5 px-6 font-semibold">الخميس</td>
                    <td className="py-5 px-6">بعد صلاة المغرب</td>
                    <td className="py-5 px-6 font-medium">شرح الحكم العطائية</td>
                    <td className="py-5 px-6 text-secondary font-semibold">د. أحمد المنصوري</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center" data-aos="fade-up">
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-6">
              انضم إلى معهد الوقف الرقمي
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-gray-100 leading-relaxed font-medium">
              سجل الآن لتتمكن من متابعة الدروس والحصول على مزايا حصرية للمشتركين
            </p>
            <Link to="/signup" className="btn-secondary text-lg px-12 py-5 inline-block font-bold shadow-2xl">
              سجل الآن
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
