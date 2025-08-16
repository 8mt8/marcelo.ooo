'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, RefreshCw } from 'lucide-react';
import { TimelineFiltersComponent } from '@/components/admin/timeline-filters';
import { TimelineTable } from '@/components/admin/timeline-table';
import { getTimelineEntries, deleteTimelineEntry } from '@/lib/timeline-service';
import type { TimelineEntryWithMedia, TimelineFilters } from '@/types/timeline';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export default function AdminTimelinePage() {
  const [entries, setEntries] = useState<TimelineEntryWithMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<TimelineFilters>({});
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  const loadEntries = async () => {
    setLoading(true);
    try {
      const data = await getTimelineEntries(filters);
      setEntries(data);
      
      // Extract unique tags for filter
      const tags = Array.from(
        new Set(data.flatMap(entry => entry.tags))
      ).sort();
      setAvailableTags(tags);
    } catch (error) {
      console.error('Error loading entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTimelineEntry(id);
      await loadEntries(); // Refresh the list
    } catch (error) {
      console.error('Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const handleFiltersChange = (newFilters: TimelineFilters) => {
    setFilters(newFilters);
  };

  // Load entries when component mounts or filters change
  useEffect(() => {
    loadEntries();
  }, [filters]);

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Timeline Entries
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage your timeline entries and their visibility.
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={loadEntries}
            disabled={loading}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          
          <Link href="/admin/timeline/new" className="btn btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Entry</span>
          </Link>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={staggerItem}>
        <TimelineFiltersComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
          availableTags={availableTags}
        />
      </motion.div>

      {/* Stats */}
      <motion.div variants={staggerItem}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {entries.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Entries
            </div>
          </div>
          
          <div className="card">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {entries.filter(e => e.is_pinned).length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Pinned
            </div>
          </div>
          
          <div className="card">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {availableTags.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Tags
            </div>
          </div>
          
          <div className="card">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {entries.filter(e => e.timeline_media.length > 0).length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              With Media
            </div>
          </div>
        </div>
      </motion.div>

      {/* Timeline Table */}
      <motion.div variants={staggerItem}>
        <TimelineTable
          entries={entries}
          onDelete={handleDelete}
          loading={loading}
        />
      </motion.div>
    </motion.div>
  );
}