import { useState } from 'react';
import { toast } from 'sonner';
import { ProfileFormData } from '@/components/profile/ProfileForm';

const readAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

/**
 * Loads the picked image into the form as a data URL, so it survives a reload
 * once saved. Nothing is persisted until the user clicks "Save changes".
 */
export const useAvatarUpload = (setFormData: React.Dispatch<React.SetStateAction<ProfileFormData>>) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleAvatarUpload = async (file: File) => {
    try {
      setIsUploading(true);
      const dataUrl = await readAsDataUrl(file);
      setFormData((prev) => ({ ...prev, avatar_url: dataUrl }));
    } catch (error) {
      console.error('Error reading avatar:', error);
      toast.error('Failed to load image');
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    handleAvatarUpload,
  };
};
