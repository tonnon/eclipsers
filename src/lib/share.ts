import { toast } from 'sonner';

/** Opens the native share sheet when available, otherwise copies the link. */
export const shareLink = async (path: string, title = 'Eclipsers') => {
  const url = new URL(path, window.location.origin).toString();
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    toast.success('Link copied to clipboard');
  } catch (error) {
    if ((error as DOMException)?.name !== 'AbortError') {
      toast.error('Could not share this link');
    }
  }
};

export const compactNumber = (value: number) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
