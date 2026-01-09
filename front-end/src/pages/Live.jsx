import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiCalendar, FiClock, FiDownload, FiBell } from 'react-icons/fi';

const Live = () => {
  const [upcomingStreams] = useState([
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

  return (
    <div className="py-12">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white py-24 md:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-heading text-5xl md:text-6xl font-extrabold mb-6" data-aos="fade-up">
            البث المباشر
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 font-medium" data-aos="fade-up" data-aos-delay="100">
            تابع دروسنا ومحاضراتنا مباشرة أثناء بثها
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Current Broadcast */}
            <div className="lg:col-span-2" data-aos="fade-up">
              <div className="card overflow-hidden">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 aspect-video rounded-t-2xl flex items-center justify-center relative">
                  <div className="absolute top-6 left-6 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2 space-x-reverse shadow-lg">
                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
                    <span>بث مباشر</span>
                  </div>
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-white bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                      <FiPlay className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-xl font-bold mb-2">انقر لمشاهدة البث المباشر</p>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-2xl font-bold mb-4">البث المباشر الآن</h2>
                  <h3 className="font-heading text-xl font-bold mb-2">شرح صحيح مسلم - كتاب الإيمان</h3>
                  <p className="text-gray-600 mb-4">
                    يتناول الدرس شرح كتاب الإيمان من صحيح الإمام مسلم، مع بيان المسائل العقدية والأحكام المستنبطة من الأحاديث.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                      <span className="font-medium">مع: د. عبدالرحمن السديس</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      البث مستمر منذ 45 دقيقة
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Link to="#" className="btn-primary flex-1 text-center">
                      مشاهدة البث
                    </Link>
                    <button className="btn-outline flex-1 flex items-center justify-center space-x-2 space-x-reverse">
                      <FiDownload className="w-4 h-4" />
                      <span>تنزيل المذكرة</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Broadcasts */}
            <div data-aos="fade-up" data-aos-delay="100">
              <h3 className="font-heading text-2xl font-bold mb-6">البث القادم</h3>
              <div className="space-y-4">
                {upcomingStreams.map((stream) => (
                  <div key={stream.id} className="card p-4">
                    <div className="flex items-start space-x-3 space-x-reverse mb-3">
                      <div className="bg-primary bg-opacity-10 rounded-full p-2 flex-shrink-0">
                        <FiPlay className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1 flex items-center space-x-2 space-x-reverse">
                          <span>{stream.date}</span>
                          <span>في</span>
                          <span>{stream.time}</span>
                        </div>
                        <h4 className="font-heading font-bold text-gray-900 mb-2 text-sm">{stream.title}</h4>
                        <p className="text-xs text-gray-600 mb-2">{stream.teacher}</p>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{stream.description}</p>
                        <div className="flex gap-2">
                          <button className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors flex items-center space-x-1 space-x-reverse">
                            <FiBell className="w-3 h-3" />
                            <span>تذكيرني</span>
                          </button>
                          <button className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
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
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-3xl font-bold">جدول البث الأسبوعي</h2>
              <button className="flex items-center space-x-2 space-x-reverse btn-outline">
                <FiDownload className="w-4 h-4" />
                <span>تحميل الجدول</span>
              </button>
            </div>
            <div className="mb-4">
              <h3 className="font-heading text-xl text-gray-700">المحاضرات الأسبوعية</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-right py-4 px-4 font-heading font-bold">اليوم</th>
                    <th className="text-right py-4 px-4 font-heading font-bold">الوقت</th>
                    <th className="text-right py-4 px-4 font-heading font-bold">عنوان الدرس</th>
                    <th className="text-right py-4 px-4 font-heading font-bold">المدرس</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">الأحد</td>
                    <td className="py-4 px-4">بعد صلاة المغرب</td>
                    <td className="py-4 px-4">شرح صحيح مسلم</td>
                    <td className="py-4 px-4">د. عبدالرحمن السديس</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">الاثنين</td>
                    <td className="py-4 px-4">بعد صلاة العصر</td>
                    <td className="py-4 px-4">شرح منظومة البيقونية</td>
                    <td className="py-4 px-4">د. عبدالله القحطاني</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">الثلاثاء</td>
                    <td className="py-4 px-4">بعد صلاة المغرب</td>
                    <td className="py-4 px-4">تفسير سورة البقرة</td>
                    <td className="py-4 px-4">د. محمد السعيدي</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">الأربعاء</td>
                    <td className="py-4 px-4">بعد صلاة العشاء</td>
                    <td className="py-4 px-4">شرح متن الأخضري</td>
                    <td className="py-4 px-4">د. عبدالرحمن الخالدي</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">الخميس</td>
                    <td className="py-4 px-4">بعد صلاة المغرب</td>
                    <td className="py-4 px-4">شرح الحكم العطائية</td>
                    <td className="py-4 px-4">د. أحمد المنصوري</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Live;
