import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiPlay, FiClock, FiVideo, FiHeadphones, FiFileText, FiUsers } from 'react-icons/fi';
import api from '../services/api';

const Recordings = () => {
  const [recordings, setRecordings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: ''
  });

  useEffect(() => {
    fetchRecordings();
  }, [filters]);

  const fetchRecordings = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.type) params.append('type', filters.type);

      // For now, we'll use courses endpoint, but this should be a recordings endpoint
      const response = await api.get(`/courses?${params.toString()}`);
      setRecordings(response.data.courses || []);
    } catch (error) {
      console.error('Error fetching recordings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <FiVideo className="w-5 h-5" />;
      case 'audio':
        return <FiHeadphones className="w-5 h-5" />;
      case 'text':
        return <FiFileText className="w-5 h-5" />;
      default:
        return <FiPlay className="w-5 h-5" />;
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
            التسجيلات
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 font-medium" data-aos="fade-up" data-aos-delay="100">
            استمع وشاهد تسجيلات الدروس والمحاضرات السابقة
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
                placeholder="البحث عن الدروس..."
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
                  <option value="الفقه">⚖️ الفقه</option>
                  <option value="التفسير">📖 التفسير</option>
                  <option value="التزكية">🕌 التزكية</option>
                  <option value="الإقراء">📜 الإقراء</option>
                  <option value="اللغة العربية">✍️ اللغة العربية</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              <div className="relative group">
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="filter-select min-w-[180px] appearance-none"
                >
                  <option value="">🎬 جميع الأنواع</option>
                  <option value="video">🎥 دروس مرئية</option>
                  <option value="audio">🎧 دروس صوتية</option>
                  <option value="text">📄 التفريغات</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Active Filters & Clear Button */}
            {(filters.category || filters.type || filters.search) && (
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
                    {filters.type === 'video' ? '🎥 دروس مرئية' : filters.type === 'audio' ? '🎧 دروس صوتية' : '📄 التفريغات'}
                  </span>
                )}
                <button
                  onClick={() => setFilters({ search: '', category: '', type: '' })}
                  className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl font-bold transition-all duration-300 border-2 border-gray-300 hover:border-gray-400 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  ✕ مسح الكل
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recordings Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-gray-600">جاري التحميل...</p>
            </div>
          ) : recordings.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">لا توجد تسجيلات متاحة</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recordings.map((recording, index) => (
                <div key={recording._id} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="relative overflow-hidden">
                    {recording.thumbnail ? (
                      <img
                        src={recording.thumbnail}
                        alt={recording.title}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                        {getTypeIcon(recording.type || 'video')}
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-xs flex items-center space-x-2 space-x-reverse">
                      {getTypeIcon(recording.type || 'video')}
                      <span>{recording.type === 'video' ? 'مرئي' : recording.type === 'audio' ? 'صوتي' : 'نصي'}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-xs font-medium">
                        {recording.category}
                      </span>
                      {recording.duration && (
                        <div className="flex items-center space-x-1 space-x-reverse text-sm text-gray-500">
                          <FiClock className="w-4 h-4" />
                          <span>{recording.duration} دقيقة</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                      {recording.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {recording.description}
                    </p>
                    <Link
                      to={`/course/${recording._id}`}
                      className="block w-full btn-primary text-center"
                    >
                      مشاهدة التسجيل
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Recordings;

