import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { FiPlay, FiCheckCircle, FiClock } from 'react-icons/fi';
import api from '../services/api';

const CoursePlaylist = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  useEffect(() => {
    const lessonId = searchParams.get('lesson');
    if (lessonId && lessons.length > 0) {
      const lesson = lessons.find(l => l._id === lessonId);
      if (lesson) setCurrentLesson(lesson);
    } else if (lessons.length > 0) {
      setCurrentLesson(lessons[0]);
    }
  }, [lessons, searchParams]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/courses/${id}/playlist`);
      setCourse(response.data.course);
      setLessons(response.data.lessons || []);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonComplete = async (lessonId) => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      fetchCourse(); // Refresh to update progress
    } catch (error) {
      console.error('Error completing lesson:', error);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player - 2/3 */}
          <div className="lg:col-span-2">
            {currentLesson ? (
              <div className="card">
                <div className="bg-gray-900 aspect-video rounded-t-xl flex items-center justify-center">
                  {currentLesson.videoUrl ? (
                    <video
                      src={currentLesson.videoUrl}
                      controls
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="text-center text-white">
                      <FiPlay className="w-20 h-20 mx-auto mb-4 opacity-50" />
                      <p>لا يوجد فيديو متاح</p>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-2xl font-bold mb-4">{currentLesson.title}</h2>
                  {currentLesson.description && (
                    <p className="text-gray-600 mb-4">{currentLesson.description}</p>
                  )}
                  <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-500">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <FiClock className="w-4 h-4" />
                      <span>{currentLesson.duration} دقيقة</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleLessonComplete(currentLesson._id)}
                    className="mt-4 btn-primary"
                  >
                    <FiCheckCircle className="inline ml-2" />
                    تم إكمال الدرس
                  </button>
                </div>
              </div>
            ) : (
              <div className="card p-12 text-center">
                <p className="text-gray-600">اختر درساً من القائمة</p>
              </div>
            )}
          </div>

          {/* Playlist - 1/3 */}
          <div>
            <div className="card p-6">
              <h3 className="font-heading text-xl font-bold mb-4">{course?.title}</h3>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {lessons.map((lesson, index) => (
                  <button
                    key={lesson._id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`w-full text-right p-4 rounded-lg transition-colors ${
                      currentLesson?._id === lesson._id
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{index + 1}</span>
                      <div className="flex-1 mr-3">
                        <p className={`font-medium ${currentLesson?._id === lesson._id ? 'text-white' : 'text-gray-900'}`}>
                          {lesson.title}
                        </p>
                        <p className={`text-xs mt-1 ${currentLesson?._id === lesson._id ? 'text-gray-200' : 'text-gray-500'}`}>
                          {lesson.duration} دقيقة
                        </p>
                      </div>
                      {lesson.isFree && (
                        <span className="text-xs bg-secondary px-2 py-1 rounded">مجاني</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePlaylist;

