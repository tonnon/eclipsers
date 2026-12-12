import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProfileActionButtonsProps {
  onCancel: () => void;
  isSaving: boolean;
}

/** Footer for the profile form. Save is the form's submit button. */
const ProfileActionButtons: React.FC<ProfileActionButtonsProps> = ({ onCancel, isSaving }) => (
  <div className="flex justify-end gap-2">
    <Button type="button" variant="ghost" onClick={onCancel}>
      Cancel
    </Button>
    <Button type="submit" disabled={isSaving} className="min-w-[130px]">
      {isSaving ? (
        <>
          <Loader2 className="animate-spin" /> Saving…
        </>
      ) : (
        'Save changes'
      )}
    </Button>
  </div>
);

export default ProfileActionButtons;
