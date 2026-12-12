import React, { useRef } from 'react';
import { Camera } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DEFAULT_AVATAR, initialsOf } from '@/hooks/useCurrentUser';

interface ProfileAvatarProps {
  avatarUrl: string | null;
  name: string;
  username: string;
  onUpload: (file: File) => Promise<void>;
}

const MAX_BYTES = 2 * 1024 * 1024;

const ProfileAvatar: React.FC<ProfileAvatarProps> = ({ avatarUrl, name, username, onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file');
    } else if (file.size > MAX_BYTES) {
      toast.error('Image must be 2 MB or smaller');
    } else {
      await onUpload(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex items-center gap-5">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="group relative rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Change avatar"
      >
        <Avatar className="h-24 w-24 ring-4 ring-white/10">
          <AvatarImage src={avatarUrl || DEFAULT_AVATAR} alt="" className="object-cover" />
          <AvatarFallback className="bg-eclipse-700 text-xl">{initialsOf(name || username || '?')}</AvatarFallback>
        </Avatar>
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-background/60 opacity-0 transition-opacity group-hover:opacity-100">
          <Camera className="h-6 w-6" />
        </span>
      </button>
      <div>
        <p className="font-semibold">Profile photo</p>
        <p className="mt-0.5 text-sm text-muted-foreground">PNG or JPG, up to 2 MB.</p>
        <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => fileInputRef.current?.click()}>
          <Camera /> Upload new
        </Button>
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        aria-label="Upload avatar"
      />
    </div>
  );
};

export default ProfileAvatar;
