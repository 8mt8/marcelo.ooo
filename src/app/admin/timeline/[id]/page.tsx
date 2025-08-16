'use client';

import { useEffect, useState } from 'react';
import { TimelineEditor } from '@/components/admin/timeline-editor';
import { getTimelineEntry } from '@/lib/timeline-service';
import type { TimelineEntryWithMedia } from '@/types/timeline';

interface EditTimelineEntryPageProps {
  params: {
    id: string;
  };
}

export default function EditTimelineEntryPage({ params }: EditTimelineEntryPageProps) {
  const [entry, setEntry] = useState<TimelineEntryWithMedia | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEntry();
  }, [params.id]);

  const loadEntry = async () => {
    try {
      const data = await getTimelineEntry(params.id);
      if (data) {
        setEntry(data);
      } else {
        setError('Timeline entry not found');
      }
    } catch (err) {
      setError('Failed to load timeline entry');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>
        <button
          onClick={() => window.history.back()}
          className="btn btn-secondary"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 mb-4">Timeline entry not found</div>
        <button
          onClick={() => window.history.back()}
          className="btn btn-secondary"
        >
          Go Back
        </button>
      </div>
    );
  }

  return <TimelineEditor entryId={params.id} initialData={entry} />;
}