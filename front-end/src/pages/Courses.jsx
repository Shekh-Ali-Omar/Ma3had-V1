import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiPlay, FiClock, FiUsers } from 'react-icons/fi';
import api from '../services/api';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: '',
    level: ''
  });

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.type) params.append('type', filters.type);
      if (filters.level) params.append('level', filters.level);

      const response = await api.get(`/courses?${params.toString()}`);
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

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
            المحتوى التعليمي
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 font-medium" data-aos="fade-up" data-aos-delay="100">
            تصفح المحتوى التعليمي المتنوع من دروس مرئية وصوتية وتفريغات
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-gradient-to-b from-white via-gray-50 to-white border-b-2 border-gray-200">
        <div className="container mx-auto px-4">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="max-w-3xl mx-auto relative">
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center shadow-lg">
                  <FiSearch className="w-5 h-5 text-white" />
                </div>
              </div>
              <input
                type="text"
                placeholder="ابحث عن الدروس..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="search-input pr-20"
              />
            </div>
          </div>
          
          {/* Filter Section */}
          <div className="max-w-5xl mx-auto">
            {/* Filter Title */}
            <div className="text-center mb-6">
              <h3 className="text-lg font-bold text-gray-700 mb-2">فلترة النتائج</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
            </div>
            
            {/* Filter Chips */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {/* Category Filter */}
              <div className="relative group">
                <div className="absolute -right-2 -top-2 w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center shadow-lg z-10">
                  <FiFilter className="w-4 h-4 text-white" />
                </div>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="filter-select min-w-[180px] appearance-none"
                >
                  <option value="">📚 جميع الفئات</option>
                  <option value="تفسير">📖 تفسير</option>
                  <option value="حديث">📜 حديث</option>
                  <option value="فقه">⚖️ فقه</option>
                  <option value="عقيدة">🕌 عقيدة</option>
                  <option value="سيرة">📚 سيرة</option>
                  <option value="أخرى">📋 أخرى</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              {/* Type Filter */}
              <div className="relative group">
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="filter-select min-w-[180px] appearance-none"
                >
                  <option value="">🎬 جميع الأنواع</option>
                  <option value="video">🎥 فيديو</option>
                  <option value="audio">🎧 صوتي</option>
                  <option value="text">📄 نصي</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              {/* Level Filter */}
              <div className="relative group">
                <select
                  value={filters.level}
                  onChange={(e) => setFilters({ ...filters, level: e.target.value })}
                  className="filter-select min-w-[180px] appearance-none"
                >
                  <option value="">📊 جميع المستويات</option>
                  <option value="مبتدئ">🌱 مبتدئ</option>
                  <option value="متوسط">📈 متوسط</option>
                  <option value="متقدم">🚀 متقدم</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Active Filters & Clear Button */}
            {(filters.category || filters.type || filters.level || filters.search) && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t-2 border-gray-200">
                <span className="text-sm font-semibold text-gray-600">الفلاتر النشطة:</span>
                {filters.search && (
                  <span className="filter-chip filter-chip-active">
                    البحث: {filters.search}
                  </span>
                )}
                {filters.category && (
                  <span className="filter-chip filter-chip-active">
                    {filters.category}
                  </span>
                )}
                {filters.type && (
                  <span className="filter-chip filter-chip-secondary">
                    {filters.type === 'video' ? '🎥 فيديو' : filters.type === 'audio' ? '🎧 صوتي' : '📄 نصي'}
                  </span>
                )}
                {filters.level && (
                  <span className="filter-chip filter-chip-active">
                    {filters.level}
                  </span>
                )}
                <button
                  onClick={() => setFilters({ search: '', category: '', type: '', level: '' })}
                  className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl font-bold transition-all duration-300 border-2 border-gray-300 hover:border-gray-400 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  ✕ مسح الكل
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-gradient-to-b from-gray-50 via-white to-gray-50">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
              <p className="mt-6 text-gray-600 font-semibold text-lg">جاري التحميل...</p>
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiSearch className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-gray-600 text-xl font-semibold mb-2">لا توجد دورات متاحة</p>
              <p className="text-gray-500">جرب البحث بكلمات مختلفة أو قم بتغيير الفلاتر</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {courses.map((course, index) => (
                <div key={course._id} className="card group" data-aos="fade-up" data-aos-delay={index * 100}>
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
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-4 py-1.5 bg-gradient-to-r from-primary to-primary-light text-white rounded-full text-xs font-bold shadow-md">
                        {course.category}
                      </span>
                      <span className="px-3 py-1 bg-secondary bg-opacity-10 text-secondary rounded-full text-xs font-semibold">
                        {course.type === 'video' ? '🎥 فيديو' : course.type === 'audio' ? '🎧 صوتي' : '📄 نصي'}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between text-sm mb-5 pb-4 border-b border-gray-100">
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-600">
                        <FiClock className="w-4 h-4 text-primary" />
                        <span className="font-medium">{course.duration} دقيقة</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse text-secondary">
                        <FiUsers className="w-4 h-4" />
                        <span className="font-semibold">{course.enrolledCount}</span>
                      </div>
                    </div>
                    <Link
                      to={`/course/${course._id}`}
                      className="block w-full btn-primary text-center font-bold shadow-lg hover:shadow-xl"
                    >
                      عرض الدورة
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {courses.length > 0 && (
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4 font-semibold">عرض {courses.length} دورة</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Courses;

