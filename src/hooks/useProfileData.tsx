import { useState } from 'react';
import { ProfileFormData } from '@/components/profile/ProfileForm';
import { DEFAULT_AVATAR, readCurrentUser } from './useCurrentUser';

const initialForm = (): ProfileFormData => {
  const user = readCurrentUser();
  return {
    name: user.isGuest && user.name === 'Guest User' ? '' : user.name,
    username: user.username === 'guest' ? '' : user.username,
    bio: user.bio,
    location: user.location,
    website: user.website,
    avatar_url: user.avatar === DEFAULT_AVATAR ? '' : user.avatar,
  };
};

export const useProfileData = () => {
  const [formData, setFormData] = useState<ProfileFormData>(initialForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return {
    formData,
    isLoading: false,
    handleChange,
    setFormData,
  };
};
