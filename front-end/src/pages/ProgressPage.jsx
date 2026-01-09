import { useState, useEffect } from 'react';
import { FiTrendingUp, FiAward, FiCheckCircle } from 'react-icons/fi';
import api from '../services/api';

const ProgressPage = () => {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/progress');
      setProgress(response.data.progress || []);
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold mb-4">تقدمي في التعلم</h1>
          <p className="text-gray-600">تابع تقدمك في جميع الدورات</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : progress.length === 0 ? (
          <div className="text-center py-20">
            <FiTrendingUp className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا يوجد تقدم مسجل بعد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {progress.map((item) => (
              <div key={item.courseId} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-xl font-bold">{item.courseTitle}</h3>
                  {item.progress === 100 && (
                    <FiAward className="w-6 h-6 text-secondary" />
                  )}
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">التقدم</span>
                    <span className="font-bold text-primary">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        item.progress === 100 ? 'bg-secondary' : 'bg-primary'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                  <FiCheckCircle className="w-4 h-4 text-green-600" />
                  <span>
                    {item.completedLessons} من {item.totalLessons} درس مكتمل
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  تاريخ التسجيل: {new Date(item.enrolledAt).toLocaleDateString('ar-SA')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressPage;

