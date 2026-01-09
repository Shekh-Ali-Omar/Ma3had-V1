import { useNavigate } from 'react-router-dom';
import useProfileCompletion from '../hooks/useProfileCompletion';

const ProfileCompletionModal = () => {
  const navigate = useNavigate();
  const { open, submitting, close, dismiss, profileCompleted } = useProfileCompletion();

  if (!open || profileCompleted) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      style={{ direction: 'rtl' }}
      onMouseDown={(e) => {
        // click outside closes (non-aggressive)
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 transform transition-all duration-300 animate-[fadeInScale_220ms_ease-out]">
        <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">
          اكتمال الملف الشخصي
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6">
          ملفك الشخصي غير مكتمل، يُرجى إكمال البيانات للاستفادة الكاملة من المنصة.
        </p>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            className="btn-primary flex-1"
            onClick={() => {
              close();
              navigate('/profile/edit');
            }}
          >
            إكمال الملف الشخصي
          </button>
          <button
            type="button"
            disabled={submitting}
            className="btn-secondary flex-1 disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={dismiss}
          >
            ذكرني لاحقًا
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletionModal;


