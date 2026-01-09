import { useCallback, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function safeParseJSON(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

/**
 * Decides whether to show the profile completion modal.
 *
 * Rules:
 * - Show only if user is authenticated and profileCompleted === false
 * - Do not show multiple times in the same session/tab
 * - If user dismissed:
 *   - show again if 24h passed OR a new login happened (authEvent)
 */
export default function useProfileCompletion() {
  const { user, isAuthenticated, updateUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const profileCompleted = !!user?.profileCompleted;

  const dismissedAt = useMemo(() => {
    // Prefer DB field; fallback to localStorage if needed
    const fromDb = user?.profileReminderDismissedAt ? new Date(user.profileReminderDismissedAt).getTime() : null;
    if (fromDb) return fromDb;
    const fromLs = safeParseJSON(localStorage.getItem('profileReminderDismissedAt'), null);
    return typeof fromLs === 'number' ? fromLs : null;
  }, [user?.profileReminderDismissedAt]);

  const authEvent = useMemo(() => {
    return safeParseJSON(localStorage.getItem('authEvent'), null);
  }, []);

  const shouldShow = useMemo(() => {
    if (!isAuthenticated || !user) return false;
    if (profileCompleted) return false;

    // no spam inside same session/tab
    try {
      if (sessionStorage.getItem('profileReminderShownThisSession') === 'true') return false;
    } catch {
      // ignore
    }

    const now = Date.now();
    const dismissedLongAgo = !dismissedAt || now - dismissedAt >= ONE_DAY_MS;
    const isNewLoginOrRegister = authEvent?.type === 'login' || authEvent?.type === 'register';

    // Show if 24h passed since last dismissal OR after a new login/register
    return dismissedLongAgo || isNewLoginOrRegister;
  }, [isAuthenticated, user, profileCompleted, dismissedAt, authEvent]);

  useEffect(() => {
    if (!shouldShow) return;
    setOpen(true);
    try {
      sessionStorage.setItem('profileReminderShownThisSession', 'true');
    } catch {
      // ignore
    }
  }, [shouldShow]);

  const dismiss = useCallback(async () => {
    setOpen(false);
    // Clear authEvent so it doesn't re-trigger while staying logged-in
    try {
      localStorage.removeItem('authEvent');
    } catch {
      // ignore
    }

    const ts = Date.now();

    // Prefer DB persistence
    setSubmitting(true);
    try {
      const res = await api.put('/users/profile/reminder-dismiss');
      const serverTs = res?.data?.profileReminderDismissedAt ? new Date(res.data.profileReminderDismissedAt).getTime() : ts;
      updateUser({ profileReminderDismissedAt: res?.data?.profileReminderDismissedAt || new Date(serverTs).toISOString() });
      localStorage.setItem('profileReminderDismissedAt', JSON.stringify(serverTs));
    } catch (e) {
      // Fallback to localStorage only
      localStorage.setItem('profileReminderDismissedAt', JSON.stringify(ts));
    } finally {
      setSubmitting(false);
    }
  }, [updateUser]);

  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.removeItem('authEvent');
    } catch {
      // ignore
    }
  }, []);

  return {
    open,
    submitting,
    profileCompleted,
    close,
    dismiss
  };
}


