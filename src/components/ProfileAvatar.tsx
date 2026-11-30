import React from 'react';
import { UserProfile } from '../types/profile';

interface ProfileAvatarProps {
  profile: UserProfile;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-7 h-7 text-xs rounded-lg',
  md: 'w-8 h-8 text-xs rounded-xl',
  lg: 'w-10 h-10 text-sm rounded-xl',
  xl: 'w-16 h-16 text-lg rounded-2xl',
  '2xl': 'w-28 h-28 sm:w-36 sm:h-36 text-2xl sm:text-3xl rounded-2xl sm:rounded-3xl',
};

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  profile,
  size = 'md',
  className = '',
}) => {
  const getInitials = (name: string, nickname?: string) => {
    const target = nickname?.trim() || name.trim();
    if (!target) return '?';
    const parts = target.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return target.slice(0, 2).toUpperCase();
  };

  const bgStyle = profile.accentColor
    ? { backgroundColor: profile.accentColor }
    : undefined;

  return (
    <div
      className={`relative shrink-0 overflow-hidden flex items-center justify-center font-bold text-white shadow-sm ring-1 ring-black/10 dark:ring-white/10 ${SIZE_MAP[size]} ${className}`}
      style={!profile.avatarUrl ? bgStyle : undefined}
    >
      {profile.avatarUrl ? (
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="select-none tracking-wider drop-shadow-sm">
          {getInitials(profile.name, profile.nickname)}
        </span>
      )}
    </div>
  );
};
