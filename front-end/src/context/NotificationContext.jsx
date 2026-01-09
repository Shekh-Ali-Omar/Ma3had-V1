import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';
import socketService from '../services/socket';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isSoundMuted, setIsSoundMuted] = useState(() => {
    try {
      return localStorage.getItem('notificationSoundMuted') === 'true';
    } catch {
      return false;
    }
  });

  /**
   * Play notification sound (if not muted)
   */
  const playNotificationSound = useCallback(() => {
    if (isSoundMuted) return;

    try {
      // Create a simple, soft notification sound using Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Soft, pleasant tone
      oscillator.frequency.value = 800; // Hz
      oscillator.type = 'sine';

      // Fade in/out for smooth sound
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.15);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.15);
    } catch (error) {
      console.warn('Could not play notification sound:', error);
    }
  }, [isSoundMuted]);

  /**
   * Toggle sound mute state
   */
  const toggleSoundMute = useCallback(() => {
    const newMutedState = !isSoundMuted;
    setIsSoundMuted(newMutedState);
    try {
      localStorage.setItem('notificationSoundMuted', newMutedState.toString());
    } catch (error) {
      console.warn('Could not save mute preference:', error);
    }
  }, [isSoundMuted]);

  /**
   * Fetch notifications from API
   */
  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      const response = await api.get('/notifications');
      const fetchedNotifications = response.data.notifications || [];
      const unread = response.data.unreadCount || 0;

      setNotifications(fetchedNotifications);
      setUnreadCount(unread);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      setNotifications([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  /**
   * Add a new notification (from Socket.io)
   */
  const addNotification = useCallback((notification) => {
    setNotifications((prev) => {
      // Check if notification already exists (prevent duplicates)
      const exists = prev.some(n => n._id === notification._id);
      if (exists) return prev;

      // Add to beginning of array
      return [notification, ...prev];
    });

    // Increase unread count if notification is unread
    if (!notification.isRead) {
      setUnreadCount((prev) => prev + 1);
      // Play sound for new notifications
      playNotificationSound();
    }
  }, [playNotificationSound]);

  /**
   * Mark a notification as read
   */
  const markAsRead = useCallback(async (notificationId) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);
      
      setNotifications((prev) => {
        const wasUnread = prev.find(n => n._id === notificationId && !n.isRead);
        
        // Decrease unread count if it was unread
        if (wasUnread) {
          setUnreadCount((count) => Math.max(0, count - 1));
        }

        // Update notification
        return prev.map((notif) =>
          notif._id === notificationId
            ? { ...notif, isRead: true, readAt: new Date() }
            : notif
        );
      });
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }, []);

  /**
   * Mark all notifications as read
   */
  const markAllAsRead = useCallback(async () => {
    try {
      await api.put('/notifications/read-all');
      
      setNotifications((prev) =>
        prev.map((notif) => ({
          ...notif,
          isRead: true,
          readAt: new Date()
        }))
      );

      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }, []);

  /**
   * Delete a notification
   */
  const deleteNotification = useCallback(async (notificationId) => {
    try {
      await api.delete(`/notifications/${notificationId}`);
      
      setNotifications((prev) => {
        const deleted = prev.find(n => n._id === notificationId);
        if (deleted && !deleted.isRead) {
          setUnreadCount((count) => Math.max(0, count - 1));
        }
        return prev.filter((notif) => notif._id !== notificationId);
      });
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  }, []);

  /**
   * Setup Socket.io connection and listeners
   */
  useEffect(() => {
    if (!isAuthenticated || !user) {
      // Disconnect if user logs out
      socketService.disconnect();
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    // Connect to Socket.io
    const token = localStorage.getItem('token');
    if (token) {
      const socket = socketService.connect(token);

      // Listen for new notifications
      socket.on('new-notification', (notification) => {
        console.log('📬 New notification received:', notification);
        addNotification(notification);
      });

      // Fetch initial notifications
      fetchNotifications();

      // Cleanup on unmount
      return () => {
        socket.off('new-notification');
      };
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, user, fetchNotifications, addNotification]);

  const value = {
    notifications,
    unreadCount,
    loading,
    isSoundMuted,
    fetchNotifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    toggleSoundMute
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

