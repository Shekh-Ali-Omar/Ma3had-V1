import { useState, useEffect } from 'react';
import { FiSearch, FiDownload, FiFilter } from 'react-icons/fi';
import CardBook from '../components/CardBook';
import api from '../services/api';

const Library = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: ''
  });

  useEffect(() => {
    fetchBooks();
  }, [filters]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);

      const response = await api.get(`/books?${params.toString()}`);
      setBooks(response.data.books || []);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary-dark to-secondary-light text-white py-24 md:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-heading text-5xl md:text-6xl font-extrabold mb-6" data-aos="fade-up">
            المكتبة الرقمية
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 font-medium" data-aos="fade-up" data-aos-delay="100">
            آلاف الكتب والمصادر العلمية في متناول يدك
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
                <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary-light rounded-xl flex items-center justify-center shadow-lg">
                  <FiSearch className="w-5 h-5 text-white" />
                </div>
              </div>
              <input
                type="text"
                placeholder="ابحث عن كتاب..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="search-input pr-20 focus:ring-secondary focus:border-secondary"
              />
            </div>
          </div>
          
          {/* Filter Section */}
          <div className="max-w-5xl mx-auto">
            {/* Filter Title */}
            <div className="text-center mb-6">
              <h3 className="text-lg font-bold text-gray-700 mb-2">فلترة النتائج</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
            </div>
            
            {/* Filter Chips */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <div className="relative group">
                <div className="absolute -right-2 -top-2 w-8 h-8 bg-gradient-to-br from-secondary to-secondary-light rounded-full flex items-center justify-center shadow-lg z-10">
                  <FiFilter className="w-4 h-4 text-white" />
                </div>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="filter-select min-w-[200px] appearance-none focus:ring-secondary focus:border-secondary"
                >
                  <option value="">📚 جميع الفئات</option>
                  <option value="تفسير">📖 تفسير</option>
                  <option value="حديث">📜 حديث</option>
                  <option value="فقه">⚖️ فقه</option>
                  <option value="عقيدة">🕌 عقيدة</option>
                  <option value="سيرة">📚 سيرة</option>
                  <option value="أدب">✍️ أدب</option>
                  <option value="تاريخ">📅 تاريخ</option>
                  <option value="أخرى">📋 أخرى</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Active Filters & Clear Button */}
            {(filters.category || filters.search) && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t-2 border-gray-200">
                <span className="text-sm font-semibold text-gray-600">الفلاتر النشطة:</span>
                {filters.search && (
                  <span className="filter-chip filter-chip-secondary">
                    البحث: {filters.search}
                  </span>
                )}
                {filters.category && (
                  <span className="filter-chip filter-chip-secondary">
                    {filters.category}
                  </span>
                )}
                <button
                  onClick={() => setFilters({ search: '', category: '' })}
                  className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl font-bold transition-all duration-300 border-2 border-gray-300 hover:border-gray-400 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  ✕ مسح الكل
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-gray-600">جاري التحميل...</p>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">لا توجد كتب متاحة</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {books.map((book, index) => (
                <div key={book._id} data-aos="fade-up" data-aos-delay={index * 100}>
                  <CardBook book={book} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Library;

