import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export interface ProfileFormData {
  name: string;
  username: string;
  bio: string | null;
  location: string | null;
  website: string | null;
  avatar_url: string | null;
}

interface ProfileFormProps {
  formData: ProfileFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const BIO_MAX = 160;

const Field: React.FC<{ id: string; label: string; hint?: React.ReactNode; children: React.ReactNode }> = ({
  id,
  label,
  hint,
  children,
}) => (
  <div className="space-y-2">
    <div className="flex items-baseline justify-between">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
    {children}
  </div>
);

const ProfileForm: React.FC<ProfileFormProps> = ({ formData, onChange }) => {
  const bioLength = formData.bio?.length ?? 0;
  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Name">
          <Input id="name" name="name" value={formData.name} onChange={onChange} placeholder="Your name" autoComplete="name" />
        </Field>
        <Field id="username" label="Username">
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
            <Input
              id="username"
              name="username"
              value={formData.username}
              onChange={onChange}
              placeholder="username"
              autoComplete="username"
              className="pl-8"
            />
          </div>
        </Field>
      </div>

      <Field
        id="bio"
        label="Bio"
        hint={
          <span className={bioLength > BIO_MAX ? 'text-destructive' : undefined}>
            {bioLength}/{BIO_MAX}
          </span>
        }
      >
        <Textarea
          id="bio"
          name="bio"
          value={formData.bio || ''}
          onChange={onChange}
          placeholder="Your gear, the eclipses you've chased, the ones on your list…"
          rows={4}
          maxLength={BIO_MAX}
        />
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="location" label="Location">
          <Input id="location" name="location" value={formData.location || ''} onChange={onChange} placeholder="City, Country" />
        </Field>
        <Field id="website" label="Website">
          <Input
            id="website"
            name="website"
            inputMode="url"
            value={formData.website || ''}
            onChange={onChange}
            placeholder="yourwebsite.com"
          />
        </Field>
      </div>
    </div>
  );
};

export default ProfileForm;
