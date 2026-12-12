import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProfileActionButtons from '@/components/profile/ProfileActionButtons';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import ProfileForm from '@/components/profile/ProfileForm';
import { Button } from '@/components/ui/button';
import { useProfileEditor } from '@/hooks/useProfileEditor';

const ProfileEdit: React.FC = () => {
  const { formData, isSaving, handleChange, handleSave, handleCancel, handleAvatarUpload } = useProfileEditor();

  return (
    <div className="mx-auto max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-4">
        <Link to="/profile">
          <ArrowLeft /> Back to profile
        </Link>
      </Button>

      <header className="mb-6">
        <p className="eyebrow">Settings</p>
        <h1 className="mt-1 text-3xl font-bold">Edit profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">This is how other eclipse chasers will see you.</p>
      </header>

      <form
        className="glass animate-fade-up divide-y divide-white/[0.06]"
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <div className="p-6">
          <ProfileAvatar
            avatarUrl={formData.avatar_url}
            name={formData.name}
            username={formData.username}
            onUpload={handleAvatarUpload}
          />
        </div>
        <div className="p-6">
          <ProfileForm formData={formData} onChange={handleChange} />
        </div>
        <div className="p-4">
          <ProfileActionButtons onCancel={handleCancel} isSaving={isSaving} />
        </div>
      </form>
    </div>
  );
};

export default ProfileEdit;
