import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ProfileFormData } from '@/components/profile/ProfileForm';
import { notifyProfileUpdated } from './useCurrentUser';

export const useProfileActions = () => {
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  const handleSave = async (formData: ProfileFormData) => {
    setIsSaving(true);
    try {
      localStorage.setItem('mockProfile', JSON.stringify(formData));
      notifyProfileUpdated();
      toast.success('Profile updated');
      navigate('/profile');
    } catch {
      toast.error('Could not save your profile — the avatar may be too large.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/profile');
  };

  return {
    isSaving,
    handleSave,
    handleCancel,
  };
};
