import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import api from '../services/api';

const TestPage = () => {
  const { id } = useParams();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTest();
  }, [id]);

  const fetchTest = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/tests/${id}`);
      setTest(response.data.test);
    } catch (error) {
      console.error('Error fetching test:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const answersArray = test.questions.map((_, index) => answers[index] || '');
      const response = await api.post(`/tests/${id}/submit`, { answers: answersArray });
      setResult(response.data.result);
    } catch (error) {
      console.error('Error submitting test:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!test) {
    return <div className="py-20 text-center">الاختبار غير موجود</div>;
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="card p-8">
          <h1 className="font-heading text-3xl font-bold mb-6">{test.title}</h1>

          {result ? (
            <div className="text-center py-12">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                result.passed ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {result.passed ? (
                  <FiCheckCircle className="w-12 h-12 text-green-600" />
                ) : (
                  <FiXCircle className="w-12 h-12 text-red-600" />
                )}
              </div>
              <h2 className={`font-heading text-2xl font-bold mb-4 ${
                result.passed ? 'text-green-600' : 'text-red-600'
              }`}>
                {result.passed ? 'نجحت في الاختبار!' : 'لم تنجح في الاختبار'}
              </h2>
              <p className="text-gray-600 mb-2">النتيجة: {result.percentage}%</p>
              <p className="text-gray-600">
                {result.correctAnswers} من {result.totalQuestions} سؤال صحيح
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {test.questions.map((question, index) => (
                <div key={index} className="border-b pb-6 last:border-0">
                  <h3 className="font-heading text-lg font-bold mb-4">
                    {index + 1}. {question.question}
                  </h3>
                  
                  {question.type === 'multiple-choice' && (
                    <div className="space-y-2">
                      {question.options.map((option, optIndex) => (
                        <label
                          key={optIndex}
                          className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={option}
                            checked={answers[index] === option}
                            onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                            className="w-4 h-4 text-primary"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === 'true-false' && (
                    <div className="space-y-2">
                      {['صحيح', 'خطأ'].map((option) => (
                        <label
                          key={option}
                          className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={option}
                            checked={answers[index] === option}
                            onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                            className="w-4 h-4 text-primary"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === 'essay' && (
                    <textarea
                      value={answers[index] || ''}
                      onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                      className="input-field"
                      rows="4"
                      placeholder="اكتب إجابتك هنا..."
                    />
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full"
              >
                {submitting ? 'جاري التقديم...' : 'تقديم الاختبار'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestPage;

