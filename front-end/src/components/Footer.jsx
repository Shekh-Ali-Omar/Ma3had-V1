import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiYoutube, FiInstagram, FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white mt-auto border-t-4 border-primary">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-heading text-xl font-bold">و</span>
              </div>
              <h3 className="text-xl font-heading font-bold">معهد الوقف الرقمي</h3>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              منصة تعليمية إسلامية تهدف إلى نشر العلوم الشرعية بمنهجية وسطية معاصرة.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <FiYoutube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-secondary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-secondary transition-colors">
                  عن المعهد
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-secondary transition-colors">
                  الدروس
                </Link>
              </li>
              <li>
                <Link to="/library" className="text-gray-400 hover:text-secondary transition-colors">
                  المكتبة
                </Link>
              </li>
              <li>
                <Link to="/recordings" className="text-gray-400 hover:text-secondary transition-colors">
                  التسجيلات
                </Link>
              </li>
              <li>
                <Link to="/live" className="text-gray-400 hover:text-secondary transition-colors">
                  البث المباشر
                </Link>
              </li>
            </ul>
          </div>

          {/* Course Categories */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">أقسام الدروس</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/courses?category=الفقه" className="text-gray-400 hover:text-secondary transition-colors">
                  الفقه
                </Link>
              </li>
              <li>
                <Link to="/courses?category=التفسير" className="text-gray-400 hover:text-secondary transition-colors">
                  التفسير
                </Link>
              </li>
              <li>
                <Link to="/courses?category=التزكية" className="text-gray-400 hover:text-secondary transition-colors">
                  التزكية
                </Link>
              </li>
              <li>
                <Link to="/courses?category=الإقراء" className="text-gray-400 hover:text-secondary transition-colors">
                  الإقراء
                </Link>
              </li>
              <li>
                <Link to="/courses?category=اللغة العربية" className="text-gray-400 hover:text-secondary transition-colors">
                  اللغة العربية
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">
                الرياض، المملكة العربية السعودية
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-gray-400">
                <FiMail className="w-5 h-5" />
                <span className="text-sm">info@alwaqf.org</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-gray-400">
                <FiPhone className="w-5 h-5" />
                <span className="text-sm">+966 12 345 6789</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} معهد الوقف الرقمي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

