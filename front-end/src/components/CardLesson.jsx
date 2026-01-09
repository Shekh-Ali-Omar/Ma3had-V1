import { Link } from 'react-router-dom';
import { FiPlay, FiClock, FiEye } from 'react-icons/fi';

const CardLesson = ({ lesson, courseId }) => {
  return (
    <div className="card group">
      <div className="relative overflow-hidden rounded-t-2xl">
        {lesson.thumbnail ? (
          <img
            src={lesson.thumbnail}
            alt={lesson.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary via-primary-light to-primary-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FiPlay className="w-12 h-12 text-white" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity transform scale-90 group-hover:scale-100">
            <Link
              to={`/course/${courseId}?lesson=${lesson._id}`}
              className="bg-white rounded-full p-5 hover:bg-secondary transition-all duration-300 shadow-2xl transform hover:scale-110"
            >
              <FiPlay className="w-8 h-8 text-primary" />
            </Link>
          </div>
        </div>
        {lesson.isFree && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-secondary to-secondary-light text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
            مجاني
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-heading text-lg font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
          {lesson.title}
        </h3>
        {lesson.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {lesson.description}
          </p>
        )}
        <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 space-x-reverse text-gray-600">
            <FiClock className="w-4 h-4 text-primary" />
            <span className="font-medium">{lesson.duration} دقيقة</span>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse text-secondary">
            <FiEye className="w-4 h-4" />
            <span className="font-semibold">{lesson.views || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardLesson;

