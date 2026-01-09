import { useMemo } from 'react';

/**
 * Avatar Component - Unified avatar display across the app
 * Single source of truth for user avatars
 * 
 * Usage:
 * <Avatar user={user} size={40} />
 * <Avatar user={user} size={96} className="border-2 border-primary" />
 */
const Avatar = ({ 
  user, 
  size = 40, 
  className = '',
  showBorder = false,
  onClick 
}) => {
  const avatarUrl = user?.avatar || '';
  const fullName = user?.fullName || '';

  const initials = useMemo(() => {
    if (!fullName) return 'U';
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    return fullName.trim().charAt(0).toUpperCase();
  }, [fullName]);

  const fontSize = useMemo(() => {
    if (size <= 32) return Math.max(10, Math.floor(size / 2.4));
    if (size <= 48) return Math.max(14, Math.floor(size / 2.2));
    return Math.max(20, Math.floor(size / 2.4));
  }, [size]);

  return (
    <div
      onClick={onClick}
      className={`
        rounded-full overflow-hidden
        flex items-center justify-center
        bg-gradient-to-br from-primary to-primary-light
        text-white font-bold
        ${showBorder ? 'border-2 border-white shadow-lg' : ''}
        ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}
        ${className}
      `}
      style={{ 
        width: size, 
        height: size,
        minWidth: size,
        minHeight: size
      }}
    >
      {avatarUrl ? (
        <img 
          src={avatarUrl} 
          alt={fullName || 'User'} 
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to initials if image fails to load
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = `<span style="font-size: ${fontSize}px">${initials}</span>`;
          }}
        />
      ) : (
        <span style={{ fontSize }}>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;

