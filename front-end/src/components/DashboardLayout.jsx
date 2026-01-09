import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiUsers, FiBook, FiFileText, FiBarChart2, 
  FiSettings, FiLogOut, FiMenu, FiX, FiBell, FiUser,
  FiVideo, FiBookOpen, FiCheckCircle, FiTrendingUp,
  FiEdit, FiTrash2, FiPlus, FiSearch, FiFilter
} from 'react-icons/fi';
import Avatar from './Avatar';

const DashboardLayout = ({ children, userRole, user }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Admin Menu Items
  const adminMenuItems = [
    { path: '/admin/dashboard', label: 'لوحة التحكم', icon: FiHome },
    { path: '/admin/users', label: 'إدارة المستخدمين', icon: FiUsers },
    { path: '/admin/courses', label: 'إدارة الدورات', icon: FiBook },
    { path: '/admin/lessons', label: 'إدارة الدروس', icon: FiVideo },
    { path: '/admin/books', label: 'إدارة الكتب', icon: FiBookOpen },
    { path: '/admin/tests', label: 'إدارة الاختبارات', icon: FiCheckCircle },
    { path: '/admin/send-notification', label: 'إرسال إشعار', icon: FiBell },
    { path: '/admin/sent-notifications', label: 'الإشعارات المرسلة', icon: FiBell },
    { path: '/admin/settings', label: 'الإعدادات', icon: FiSettings },
    { path: '/admin/profile', label: 'الملف الشخصي', icon: FiUser },
  ];

  // Teacher Menu Items
  const teacherMenuItems = [
    { path: '/teacher/dashboard', label: 'لوحة التحكم', icon: FiHome },
    { path: '/teacher/courses', label: 'دوراتي', icon: FiBook },
    { path: '/teacher/lessons', label: 'دروسي', icon: FiVideo },
    { path: '/teacher/students', label: 'الطلاب', icon: FiUsers },
    { path: '/teacher/tests', label: 'الاختبارات', icon: FiCheckCircle },
    { path: '/teacher/analytics', label: 'الإحصائيات', icon: FiBarChart2 },
    { path: '/teacher/profile', label: 'الملف الشخصي', icon: FiUser },
  ];

  // Student Menu Items
  const studentMenuItems = [
    { path: '/student/dashboard', label: 'لوحة التحكم', icon: FiHome },
    { path: '/student/courses', label: 'دوراتي', icon: FiBook },
    { path: '/student/lessons', label: 'دروسي', icon: FiVideo },
    { path: '/student/tests', label: 'اختباراتي', icon: FiCheckCircle },
    { path: '/student/progress', label: 'التقدم', icon: FiTrendingUp },
    { path: '/student/notifications', label: 'الإشعارات', icon: FiBell },
    { path: '/student/profile', label: 'الملف الشخصي', icon: FiUser },
  ];

  const menuItems = userRole === 'admin' ? adminMenuItems : 
                   userRole === 'teacher' ? teacherMenuItems : 
                   studentMenuItems;

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
        <h1 className="font-heading text-xl font-bold text-primary">لوحة التحكم</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 z-40
            bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            w-64 lg:w-72
            h-screen
            overflow-y-auto
          `}
        >
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary">معهد الوقف الرقمي</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {userRole === 'admin' ? 'لوحة الإدارة' : 
                   userRole === 'teacher' ? 'لوحة المعلم' : 
                   'لوحة الطالب'}
                </p>
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:block p-2 rounded-lg hover:bg-gray-100"
              >
                <FiX className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3 space-x-reverse">
              <Avatar user={user} size={48} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{user?.fullName || 'المستخدم'}</p>
                <p className="text-sm text-gray-500 truncate">{user?.email || ''}</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-xl
                    transition-all duration-200
                    ${active
                      ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-gray-500'}`} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200 mt-auto">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
            >
              <FiLogOut className="w-5 h-5" />
              <span className="font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0 min-h-screen">
          {/* Top Bar */}
          <div className="bg-white border-b border-gray-200 px-6 py-4 hidden lg:flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <FiMenu className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="font-heading text-2xl font-bold text-gray-900">
                {menuItems.find(item => isActive(item.path))?.label || 'لوحة التحكم'}
              </h1>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <FiBell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <Link
                to={userRole === 'admin' ? '/admin/profile' : 
                    userRole === 'teacher' ? '/teacher/profile' : 
                    '/student/profile'}
                className="flex items-center space-x-2 space-x-reverse"
              >
                <Avatar user={user} size={40} />
              </Link>
            </div>
          </div>

          {/* Page Content */}
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

