import { FiDownload, FiFileText, FiUser } from 'react-icons/fi';
import api from '../services/api';

const CardBook = ({ book }) => {
  const handleDownload = async () => {
    try {
      const response = await api.post(`/books/${book._id}/download`);
      window.open(response.data.downloadUrl, '_blank');
    } catch (error) {
      console.error('Error downloading book:', error);
    }
  };

  return (
    <div className="card group">
      <div className="relative overflow-hidden rounded-t-2xl">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-64 bg-gradient-to-br from-secondary via-secondary-light to-secondary-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FiFileText className="w-12 h-12 text-white" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-6">
        <div className="mb-3">
          <span className="px-4 py-1.5 bg-gradient-to-r from-secondary to-secondary-light text-white rounded-full text-xs font-bold shadow-md inline-block">
            {book.category}
          </span>
        </div>
        <h3 className="font-heading text-lg font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
          {book.title}
        </h3>
        <div className="flex items-center space-x-2 space-x-reverse text-gray-600 mb-3">
          <FiUser className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium">{book.author}</span>
        </div>
        {book.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {book.description}
          </p>
        )}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
            <span className="font-semibold">{book.pages}</span>
            <span>صفحة</span>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-secondary to-secondary-light text-white px-5 py-2.5 rounded-xl hover:from-secondary-dark hover:to-secondary transition-all duration-300 font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <FiDownload className="w-4 h-4" />
            <span>تحميل</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardBook;

