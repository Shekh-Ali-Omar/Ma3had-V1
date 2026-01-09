import { useMemo, useRef, useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import imageCompression from 'browser-image-compression';
import { FiCamera, FiImage, FiUpload, FiX } from 'react-icons/fi';
import api from '../services/api';
import { getCroppedCircleBlob } from '../utils/imageCrop';
import { useAuth } from '../context/AuthContext';
import Avatar from './Avatar';

/**
 * ProfileImageUploader
 * - Modal with: camera capture OR device picker
 * - Instant preview
 * - Circular crop
 * - Client-side compression
 * - Upload to backend (Cloudinary) and persist in DB
 */
const ProfileImageUploader = ({ size = 96 }) => {
  const { user, updateUser } = useAuth();
  const avatarUrl = user?.avatar || '';

  const [pickerOpen, setPickerOpen] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [uploading, setUploading] = useState(false);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Memoized crop change handler with requestAnimationFrame for smooth performance
  const onCropChange = useCallback((newCrop) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = requestAnimationFrame(() => {
      setCrop(newCrop);
    });
  }, []);

  // Memoized zoom change handler
  const onZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);

  // Memoized crop complete handler - only called when user releases mouse
  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const onSelectFile = useCallback(async (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    setPickerOpen(false);
    setCropOpen(true);
  }, []);

  const handleUpload = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    setUploading(true);

    try {
      const circleBlob = await getCroppedCircleBlob(imageSrc, croppedAreaPixels, 360);

      // Compress (performance-friendly)
      const compressed = await imageCompression(circleBlob, {
        maxSizeMB: 0.35,
        maxWidthOrHeight: 360,
        useWebWorker: true,
        fileType: 'image/jpeg'
      });

      const form = new FormData();
      form.append('avatar', compressed, 'avatar.jpg');

      const res = await api.post('/users/profile/avatar', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const updated = res?.data?.user || {};
      updateUser(updated);

      setCropOpen(false);
      setImageSrc('');
      setCroppedAreaPixels(null);
    } catch (error) {
      console.error('Avatar upload failed:', error);
      const errorMessage = error.response?.data?.message || error.message || 'حدث خطأ أثناء رفع الصورة';
      
      // Show warning if using fallback
      if (error.response?.data?.warning) {
        alert(`⚠️ ${error.response.data.warning}\n\n${errorMessage}`);
      } else {
        alert(`❌ ${errorMessage}`);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      {/* Avatar button - using unified Avatar component */}
      <button
        type="button"
        onClick={() => setPickerOpen(true)}
        className="relative group"
        aria-label="تعديل صورة الملف الشخصي"
      >
        <Avatar user={user} size={size} showBorder className="shadow-lg" />
        <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/25 transition-colors duration-200" />
        <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center shadow-md">
          <FiUpload className="w-4 h-4" />
        </div>
      </button>

      {/* Hidden inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onSelectFile(e.target.files?.[0])}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="user"
        className="hidden"
        onChange={(e) => onSelectFile(e.target.files?.[0])}
      />

      {/* Picker Modal */}
      {pickerOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          style={{ direction: 'rtl' }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPickerOpen(false);
          }}
        >
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-lg font-bold text-gray-900">تغيير صورة البروفايل</h3>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-gray-100"
                onClick={() => setPickerOpen(false)}
              >
                <FiX className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                className="w-full btn-primary flex items-center justify-center gap-2"
                onClick={() => cameraInputRef.current?.click()}
              >
                <FiCamera className="w-5 h-5" />
                التقاط صورة بالكاميرا
              </button>
              <button
                type="button"
                className="w-full btn-secondary flex items-center justify-center gap-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <FiImage className="w-5 h-5" />
                اختيار صورة من الجهاز
              </button>
              <p className="text-xs text-gray-500 leading-relaxed">
                سيتم قص الصورة بشكل دائري وضغطها لتحسين الأداء.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Crop Modal - Fixed: No auto-close, only explicit buttons */}
      {cropOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 px-4"
          style={{ direction: 'rtl' }}
          // NO onClick handler - modal only closes via explicit buttons
        >
          <div 
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onMouseUp={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-gray-900">قص الصورة</h3>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-gray-100"
                onClick={() => {
                  setCropOpen(false);
                  setImageSrc('');
                }}
              >
                <FiX className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div 
              className="relative w-full h-[360px] bg-gray-900"
              onMouseDown={(e) => e.stopPropagation()}
              onMouseMove={(e) => e.stopPropagation()}
              onMouseUp={(e) => e.stopPropagation()}
            >
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={onCropChange}
                onZoomChange={onZoomChange}
                onCropComplete={onCropComplete}
                restrictPosition={false}
              />
            </div>

            <div className="px-5 py-4 flex items-center gap-3">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-gray-600 mb-1">التكبير</label>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.01}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-secondary"
                />
              </div>
              <button
                type="button"
                className="btn-secondary"
                disabled={uploading}
                onClick={() => {
                  setCropOpen(false);
                  setImageSrc('');
                }}
              >
                إلغاء
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={uploading}
                onClick={handleUpload}
              >
                {uploading ? 'جارٍ الحفظ...' : 'حفظ'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileImageUploader;


