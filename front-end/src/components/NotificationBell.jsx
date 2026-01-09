import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBell, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

/**
 * NotificationBell Component
 * Displays a bell icon with unread count badge and optional dropdown preview
 */
const NotificationBell = () => {
  const { user, isAuthenticated } = useAuth();
  const {
    notifications,
    unreadCount,
    markAllAsRead,
    isSoundMuted,
    toggleSoundMute
  } = useNotifications();
  const navigate = useNavigate();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const dropdownRef = useRef(null);
  const bellRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        bellRef.current &&
        !bellRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Pulse animation when new notification arrives
  useEffect(() => {
    if (unreadCount > 0) {
      setIsPulsing(true);
      const timer = setTimeout(() => setIsPulsing(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [unreadCount]);

  // Get dashboard notifications route based on user role
  const getNotificationsRoute = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin/notifications';
    if (user.role === 'teacher') return '/teacher/notifications';
    if (user.role === 'student') return '/student/notifications';
    return '/login';
  };

  // Handle bell click - navigate to notifications page and mark all as read
  const handleBellClick = () => {
    if (unreadCount > 0) {
      markAllAsRead();
    }
    navigate(getNotificationsRoute());
    setIsDropdownOpen(false);
  };

  // Format relative time (Arabic)
  const getRelativeTime = (date) => {
    const now = new Date();
    const notificationDate = new Date(date);
    const diffInSeconds = Math.floor((now - notificationDate) / 1000);

    if (diffInSeconds < 60) return 'الآن';
    if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `قبل ${minutes} ${minutes === 1 ? 'دقيقة' : 'دقائق'}`;
    }
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `قبل ${hours} ${hours === 1 ? 'ساعة' : 'ساعات'}`;
    }
    const days = Math.floor(diffInSeconds / 86400);
    return `قبل ${days} ${days === 1 ? 'يوم' : 'أيام'}`;
  };

  // Get priority color class
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-4 border-red-500';
      case 'high':
        return 'border-l-4 border-orange-500';
      case 'medium':
        return 'border-l-4 border-secondary';
      default:
        return 'border-l-4 border-gray-300';
    }
  };

  // Get last 5 notifications for preview
  const previewNotifications = notifications.slice(0, 5);

  // Don't show bell if user is not authenticated
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        ref={bellRef}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="relative p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 group"
        aria-label="الإشعارات"
      >
        <FiBell
          className={`w-6 h-6 text-gray-700 group-hover:text-secondary transition-colors ${
            isPulsing ? 'animate-pulse' : ''
          }`}
        />

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span
            className={`absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full text-xs font-bold text-white bg-secondary shadow-lg transform transition-transform ${
              isPulsing ? 'scale-110' : 'scale-100'
            }`}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}

        {/* Subtle glow on hover */}
        <span className="absolute inset-0 rounded-lg bg-secondary opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      </button>

      {/* Dropdown Preview */}
      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
          style={{ direction: 'rtl' }}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-secondary/5">
            <h3 className="font-heading font-bold text-gray-800">الإشعارات</h3>
            <div className="flex items-center space-x-2 space-x-reverse">
              {/* Sound Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSoundMute();
                }}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label={isSoundMuted ? 'تفعيل الصوت' : 'إيقاف الصوت'}
              >
                {isSoundMuted ? (
                  <FiVolumeX className="w-4 h-4 text-gray-500" />
                ) : (
                  <FiVolume2 className="w-4 h-4 text-secondary" />
                )}
              </button>
              {unreadCount > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markAllAsRead();
                  }}
                  className="text-xs text-secondary hover:text-secondary-dark font-medium"
                >
                  تعليم الكل كمقروء
                </button>
              )}
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {previewNotifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                <FiBell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">لا توجد إشعارات</p>
              </div>
            ) : (
              previewNotifications.map((notification) => (
                <div
                  key={notification._id}
                  onClick={handleBellClick}
                  className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${
                    !notification.isRead ? 'bg-primary/5' : ''
                  } ${getPriorityColor(notification.priority || 'low')}`}
                >
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4
                          className={`text-sm font-semibold truncate ${
                            !notification.isRead ? 'text-gray-900' : 'text-gray-700'
                          }`}
                        >
                          {notification.title}
                        </h4>
                        {!notification.isRead && (
                          <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 ml-2" />
                        )}
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2 mb-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400">
                        {getRelativeTime(notification.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer - View All */}
          {notifications.length > 5 && (
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50">
              <button
                onClick={handleBellClick}
                className="w-full text-center text-sm text-secondary hover:text-secondary-dark font-medium"
              >
                عرض جميع الإشعارات ({notifications.length})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;

