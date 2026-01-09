import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Redirects /profile/edit to the correct role profile page.
 * This keeps the UX simple while preserving existing role dashboards.
 */
const ProfileEditRedirect = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }
    if (user.role === 'admin') navigate('/admin/profile', { replace: true });
    else if (user.role === 'teacher') navigate('/teacher/profile', { replace: true });
    else if (user.role === 'student') navigate('/student/profile', { replace: true });
    else navigate('/', { replace: true });
  }, [user, navigate]);

  return null;
};

export default ProfileEditRedirect;


