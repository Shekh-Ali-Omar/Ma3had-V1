import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';
import NotificationBell from './NotificationBell';
import Avatar from './Avatar';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.role === 'teacher') return '/teacher/dashboard';
    if (user.role === 'student') return '/student/dashboard';
    return '/login';
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 space-x-reverse hover:opacity-80 transition-opacity">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-heading text-2xl font-bold">و</span>
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-primary">معهد الوقف الرقمي</h1>
              <p className="text-xs text-gray-500 font-medium">Al-Waqf Digital Institute</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 space-x-reverse">
            <Link to="/" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              الرئيسية
            </Link>
            <Link to="/about" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              عن المعهد
            </Link>
            <Link to="/courses" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              الدروس
            </Link>
            <Link to="/library" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              المكتبة
            </Link>
            <Link to="/recordings" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              التسجيلات
            </Link>
            <Link to="/live" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              البث المباشر
            </Link>
            <Link to="/contact" className="text-gray-800 hover:text-primary transition-colors font-semibold text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
              التواصل
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-3 space-x-reverse">
                {/* Notification Bell */}
                <NotificationBell />
                
                {/* User Profile */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 space-x-reverse text-gray-800 hover:text-primary transition-all duration-300 px-4 py-2 rounded-xl hover:bg-gray-50 font-semibold"
                  >
                    <Avatar user={user} size={40} />
                    <span>{user.fullName}</span>
                  </button>
                {isProfileOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-100">
                    <Link
                      to={getDashboardLink()}
                      className="block px-5 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-primary hover:to-primary-light hover:text-white transition-all duration-300 font-medium"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      لوحة التحكم
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-right px-5 py-3 text-red-600 hover:bg-red-50 flex items-center space-x-2 space-x-reverse transition-all duration-300 font-medium"
                    >
                      <FiLogOut className="w-4 h-4" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                )}
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm px-6 py-2.5">
                تسجيل الدخول
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-primary"
          >
            {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <Link
              to="/"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              الرئيسية
            </Link>
            <Link
              to="/about"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              عن المعهد
            </Link>
            <Link
              to="/courses"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              الدروس
            </Link>
            <Link
              to="/library"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              المكتبة
            </Link>
            <Link
              to="/recordings"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              التسجيلات
            </Link>
            <Link
              to="/live"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              البث المباشر
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              التواصل
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardLink()}
                  className="block py-2 text-gray-700 hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  لوحة التحكم
                </Link>
                <button
                  onClick={handleLogout}
                  className="block py-2 text-red-600"
                >
                  تسجيل الخروج
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="block py-2 btn-primary text-center"
                onClick={() => setIsOpen(false)}
              >
                تسجيل الدخول
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

