import { useEffect, useState } from 'react';

export const DEFAULT_AVATAR = '/guest-avatar.svg';
export const PROFILE_UPDATED_EVENT = 'eclipsers:profile-updated';

export type CurrentUser = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  website: string;
  isGuest: boolean;
};

const safeParse = (value: string | null) => {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

/** Reads the mock session (mockUser) merged with locally saved profile edits (mockProfile). */
export const readCurrentUser = (): CurrentUser => {
  const user = safeParse(localStorage.getItem('mockUser'));
  const profile = safeParse(localStorage.getItem('mockProfile')) ?? {};
  const name = profile.name || user?.name || 'Guest User';
  return {
    id: user?.id ?? 'guest',
    name,
    username: profile.username || user?.username || 'guest',
    avatar: profile.avatar_url || user?.avatar_url || DEFAULT_AVATAR,
    bio: profile.bio || '',
    location: profile.location || '',
    website: profile.website || '',
    isGuest: !user,
  };
};

export const notifyProfileUpdated = () => {
  window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
};

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '?';

export const useCurrentUser = () => {
  const [user, setUser] = useState<CurrentUser>(readCurrentUser);

  useEffect(() => {
    const refresh = () => setUser(readCurrentUser());
    window.addEventListener(PROFILE_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(PROFILE_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return user;
};
