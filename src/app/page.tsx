'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ConstellationTimeline } from '@/components/timeline/constellation-timeline';
import { createClientComponentClient } from '@/lib/supabase';
import type { TimelineEntryWithMedia } from '@/types/timeline';

export default function HomePage() {
  const [timelineEntries, setTimelineEntries] = useState<TimelineEntryWithMedia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTimelineEntries() {
      const supabase = createClientComponentClient();
      
      const { data, error } = await supabase
        .from('timeline_entries')
        .select(`
          *,
          timeline_media (
            id,
            url,
            alt,
            sort_order
          )
        `)
        .order('event_date', { ascending: false })
        .limit(50); // Get more entries for the timeline

      if (error) {
        console.error('Error fetching timeline entries:', error);
        setTimelineEntries([]);
      } else if (data) {
        // Transform to include media
        const entries = (data as any[]).map(entry => ({
          ...entry,
          timeline_media: entry.timeline_media.sort((a: any, b: any) => 
            a.sort_order - b.sort_order
          )
        })) as TimelineEntryWithMedia[];
        setTimelineEntries(entries);
      }
      
      setLoading(false);
    }

    fetchTimelineEntries();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <motion.div
          className="w-16 h-16 border-2 border-gray-300 dark:border-gray-700 rounded-full"
          style={{ borderTopColor: '#3b82f6' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  if (timelineEntries.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-light text-gray-900 dark:text-white">
            Timeline Coming Soon
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Check back soon to explore my journey.
          </p>
        </div>
      </div>
    );
  }

  return <ConstellationTimeline entries={timelineEntries} />;
}