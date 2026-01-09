import { useState, useEffect } from 'react';
import { FiUser, FiSave, FiMail, FiPhone, FiMapPin, FiCalendar, FiGlobe } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import ProfileImageUploader from '../../../components/ProfileImageUploader';
import PhoneInputField from '../../../components/PhoneInputField';
import UnifiedInput from '../../../components/UnifiedInput';
import DatePickerField from '../../../components/DatePickerField';

const AdminProfile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    firstNameArabic: '',
    lastNameArabic: '',
    firstNameLatin: '',
    lastNameLatin: '',
    email: '',
    phone: '',
    phoneCountryCode: '+213',
    whatsapp: '',
    whatsappCountryCode: '+213',
    nationality: '',
    dateOfBirth: '',
    placeOfBirth: '',
    currentAddress: '',
    city: '',
    country: 'الجزائر',
    bio: ''
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const fetchProfile = async () => {
      if (!isMounted) return;
      
      try {
        const response = await api.get('/users/profile');
        if (!isMounted) return;
        
        const userData = response.data.user;
        const newFormData = {
          fullName: userData.fullName || '',
          firstNameArabic: userData.firstNameArabic || '',
          lastNameArabic: userData.lastNameArabic || '',
          firstNameLatin: userData.firstNameLatin || '',
          lastNameLatin: userData.lastNameLatin || '',
          email: userData.email || '',
          phone: userData.phone || '',
          phoneCountryCode: userData.phoneCountryCode || '+213',
          whatsapp: userData.whatsapp || '',
          whatsappCountryCode: userData.whatsappCountryCode || '+213',
          nationality: userData.nationality || '',
          dateOfBirth: userData.dateOfBirth ? new Date(userData.dateOfBirth).toISOString().split('T')[0] : '',
          placeOfBirth: userData.placeOfBirth || '',
          currentAddress: userData.currentAddress || '',
          city: userData.city || '',
          country: userData.country || 'الجزائر',
          bio: userData.bio || ''
        };
        
        setFormData(newFormData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching profile:', error);
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await api.put('/users/profile', formData);
      updateUser(response.data.user);
      alert('تم تحديث الملف الشخصي بنجاح');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('حدث خطأ أثناء تحديث الملف الشخصي');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout userRole="admin" user={user}>
        <div className="flex items-center justify-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">الملف الشخصي</h1>
          <p className="text-gray-600">تحديث معلوماتك الشخصية</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Header Section */}
          <div className="card p-6">
            <div className="flex items-center gap-6 pb-6 border-b">
              <ProfileImageUploader size={96} />
              <div>
                <h2 className="font-heading text-2xl font-bold text-gray-900 mb-1">{user?.fullName || 'المدير'}</h2>
                <p className="text-gray-600">{user?.email}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                  مدير
                </span>
              </div>
            </div>
          </div>

          {/* Personal Information - Arabic */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiUser className="w-5 h-5 text-primary" />
              المعلومات الشخصية (عربي)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UnifiedInput
                label="الاسم الكامل"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                icon={FiUser}
              />
              <UnifiedInput
                label="الاسم الأول"
                type="text"
                value={formData.firstNameArabic}
                onChange={(e) => handleChange('firstNameArabic', e.target.value)}
                icon={FiUser}
              />
              <UnifiedInput
                label="اسم العائلة"
                type="text"
                value={formData.lastNameArabic}
                onChange={(e) => handleChange('lastNameArabic', e.target.value)}
                icon={FiUser}
              />
            </div>
          </div>

          {/* Personal Information - Latin */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiUser className="w-5 h-5 text-secondary" />
              المعلومات الشخصية (لاتيني)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UnifiedInput
                label="الاسم الأول (Latin)"
                type="text"
                value={formData.firstNameLatin}
                onChange={(e) => handleChange('firstNameLatin', e.target.value)}
                icon={FiUser}
              />
              <UnifiedInput
                label="اسم العائلة (Latin)"
                type="text"
                value={formData.lastNameLatin}
                onChange={(e) => handleChange('lastNameLatin', e.target.value)}
                icon={FiUser}
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiMail className="w-5 h-5 text-primary" />
              معلومات الاتصال
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UnifiedInput
                label="البريد الإلكتروني"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                icon={FiMail}
              />
              <PhoneInputField
                label="رقم الهاتف"
                phone={formData.phone}
                phoneCountryCode={formData.phoneCountryCode}
                onChange={({ phoneCountryCode, phone }) => {
                  handleChange('phoneCountryCode', phoneCountryCode);
                  handleChange('phone', phone);
                }}
                placeholder="رقم الهاتف"
              />
              <PhoneInputField
                label="رقم واتساب"
                phone={formData.whatsapp}
                phoneCountryCode={formData.whatsappCountryCode}
                onChange={({ phoneCountryCode, phone }) => {
                  handleChange('whatsappCountryCode', phoneCountryCode);
                  handleChange('whatsapp', phone);
                }}
                placeholder="رقم واتساب"
              />
            </div>
          </div>

          {/* Personal Details */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiCalendar className="w-5 h-5 text-primary" />
              التفاصيل الشخصية
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UnifiedInput
                label="الجنسية"
                type="text"
                value={formData.nationality}
                onChange={(e) => handleChange('nationality', e.target.value)}
                placeholder="مثل: سعودي"
                icon={FiGlobe}
              />
              <DatePickerField
                label="تاريخ الميلاد"
                value={formData.dateOfBirth}
                onChange={(value) => handleChange('dateOfBirth', value)}
                placeholder="اختر تاريخ الميلاد"
              />
              <UnifiedInput
                label="مكان الميلاد"
                type="text"
                value={formData.placeOfBirth}
                onChange={(e) => handleChange('placeOfBirth', e.target.value)}
                placeholder="مثل: الجزائر العاصمة"
                icon={FiMapPin}
              />
            </div>
          </div>

          {/* Address Information */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiMapPin className="w-5 h-5 text-primary" />
              معلومات العنوان
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <UnifiedInput
                  label="العنوان الحالي"
                  type="text"
                  value={formData.currentAddress}
                  onChange={(e) => handleChange('currentAddress', e.target.value)}
                  placeholder="العنوان الكامل"
                  icon={FiMapPin}
                />
              </div>
              <UnifiedInput
                label="المدينة"
                type="text"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="مثل: الجزائر العاصمة"
                icon={FiMapPin}
              />
              <UnifiedInput
                label="الدولة"
                type="text"
                value={formData.country}
                onChange={(e) => handleChange('country', e.target.value)}
                placeholder="مثل: الجزائر"
                icon={FiGlobe}
              />
            </div>
          </div>

          {/* Bio */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiGlobe className="w-5 h-5 text-primary" />
              نبذة عنك
            </h3>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">النبذة الشخصية</label>
              <textarea
                value={formData.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                rows="5"
                placeholder="اكتب نبذة عنك..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="card p-6">
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="btn-primary flex items-center gap-2"
              >
                <FiSave className="w-5 h-5" />
                {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AdminProfile;

