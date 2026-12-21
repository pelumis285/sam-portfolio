import { ChangeEvent, useState } from 'react';
import { FileUp, LoaderCircle, X } from 'lucide-react';
import type { PortfolioAttachment } from '../../data/portfolioData';

type Props = {
  attachments: PortfolioAttachment[];
  onChange: (attachments: PortfolioAttachment[]) => void;
};

export default function AttachmentUploader({ attachments, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    setError('');
    const form = new FormData();
    form.append('file', file);

    try {
      const response = await fetch('/api/uploads', {
        method: 'POST',
        credentials: 'same-origin',
        body: form,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.attachment) {
        throw new Error(data?.message || 'Unable to upload the file.');
      }
      onChange([...attachments, data.attachment]);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Unable to upload the file.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="rounded-xl border border-dark-700 bg-dark-900/50 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-medium text-white">Files and documents</h3>
          <p className="text-xs text-dark-400">PDF, ZIP, Word, JPG, PNG, or WebP. Maximum 32 MB.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dark-700 px-3 py-2 text-sm text-dark-200 hover:bg-dark-800">
          {uploading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <FileUp className="h-4 w-4" />}
          {uploading ? 'Uploading' : 'Add file'}
          <input className="sr-only" type="file" accept=".pdf,.zip,.doc,.docx,.jpg,.jpeg,.png,.webp" onChange={upload} disabled={uploading} />
        </label>
      </div>
      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      {attachments.length > 0 && (
        <ul className="mt-3 space-y-2">
          {attachments.map((attachment) => (
            <li key={attachment.id} className="flex min-w-0 items-center justify-between gap-3 rounded-lg bg-dark-800 px-3 py-2 text-sm">
              <a className="truncate text-primary-300 hover:text-primary-200" href={attachment.url} target="_blank" rel="noreferrer">{attachment.name}</a>
              <button type="button" onClick={() => onChange(attachments.filter((item) => item.id !== attachment.id))} className="rounded p-1 text-dark-400 hover:bg-red-500/10 hover:text-red-300" aria-label={`Remove ${attachment.name}`}>
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
