import Counter from '../components/Counter';
import { FiTarget, FiEye, FiHeart, FiAward } from 'react-icons/fi';

const About = () => {
  return (
    <div className="py-12">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl font-bold mb-6" data-aos="fade-up">
            عن المعهد
          </h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            معهد الإمام الشاطبي - منصة تعليمية إسلامية شاملة
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none" data-aos="fade-up">
              <h2 className="font-heading text-3xl font-bold mb-6">نبذة عن المعهد</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                معهد الإمام الشاطبي هو منصة تعليمية إسلامية متخصصة في نشر العلم الشرعي والمعرفة الصحيحة.
                نسعى إلى تقديم محتوى تعليمي عالي الجودة يخدم طلاب العلم في جميع أنحاء العالم.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                نقدم دورات متنوعة في التفسير والحديث والفقه والعقيدة والسيرة النبوية، بالإضافة إلى مكتبة
                رقمية غنية بالكتب والمصادر العلمية، وجلسات بث مباشر مع كبار الشيوخ والعلماء.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8" data-aos="fade-up">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                <FiEye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">الرؤية</h3>
              <p className="text-gray-700 leading-relaxed">
                أن نكون المنصة التعليمية الإسلامية الرائدة في العالم العربي، التي تساهم في نشر العلم
                الشرعي الصحيح وتخريج جيل من طلاب العلم المتمكنين.
              </p>
            </div>
            <div className="card p-8" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                <FiTarget className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">الرسالة</h3>
              <p className="text-gray-700 leading-relaxed">
                تقديم تعليم إسلامي عالي الجودة عبر منصة رقمية حديثة، تجمع بين الأصالة والمعاصرة،
                وتسهل الوصول إلى العلم الشرعي لكل من يطلبه.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12" data-aos="fade-up">
            قيمنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-aos="fade-up" data-aos-delay="100">
              <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">الأصالة</h3>
              <p className="text-gray-600">الالتزام بالمنهج الصحيح والأصول العلمية الراسخة</p>
            </div>
            <div className="text-center" data-aos="fade-up" data-aos-delay="200">
              <div className="w-20 h-20 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="w-10 h-10 text-secondary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">الجودة</h3>
              <p className="text-gray-600">تقديم محتوى تعليمي متميز بمعايير عالية</p>
            </div>
            <div className="text-center" data-aos="fade-up" data-aos-delay="300">
              <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTarget className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">الشمولية</h3>
              <p className="text-gray-600">تغطية جميع جوانب العلم الشرعي</p>
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center" data-aos="zoom-in">
              <div className="text-5xl font-heading font-bold text-primary mb-2">
                <Counter end={5000} suffix="+" />
              </div>
              <p className="text-gray-600 font-medium">طالب</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="100">
              <div className="text-5xl font-heading font-bold text-primary mb-2">
                <Counter end={500} suffix="+" />
              </div>
              <p className="text-gray-600 font-medium">كتاب</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="200">
              <div className="text-5xl font-heading font-bold text-primary mb-2">
                <Counter end={10} suffix="+" />
              </div>
              <p className="text-gray-600 font-medium">سنوات خبرة</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="300">
              <div className="text-5xl font-heading font-bold text-primary mb-2">
                <Counter end={1000} suffix="+" />
              </div>
              <p className="text-gray-600 font-medium">درس</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

