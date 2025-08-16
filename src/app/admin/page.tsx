'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, BarChart3, Eye } from 'lucide-react';
import Link from 'next/link';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { getTimelineStats, getTimelineEntries } from '@/lib/timeline-service';
import type { TimelineEntryWithMedia } from '@/types/timeline';

const quickActions = [
  {
    name: 'Create New Entry',
    href: '/admin/timeline/new',
    description: 'Add a new timeline entry',
    icon: Plus,
    color: 'bg-brand-500 hover:bg-brand-600',
  },
  {
    name: 'View Timeline',
    href: '/admin/timeline',
    description: 'Manage your timeline entries',
    icon: Calendar,
    color: 'bg-green-500 hover:bg-green-600',
  },
  {
    name: 'View Site',
    href: '/',
    description: 'See your public timeline',
    icon: Eye,
    color: 'bg-blue-500 hover:bg-blue-600',
  },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { name: 'Total Entries', value: '0', icon: Calendar },
    { name: 'Published', value: '0', icon: Eye },
    { name: 'This Month', value: '0', icon: Plus },
    { name: 'Total Views', value: '0', icon: BarChart3 },
  ]);
  const [recentEntries, setRecentEntries] = useState<TimelineEntryWithMedia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsData, entriesData] = await Promise.all([
        getTimelineStats(),
        getTimelineEntries({}, { column: 'created_at', ascending: false })
      ]);

      setStats([
        { name: 'Total Entries', value: statsData.totalEntries.toString(), icon: Calendar },
        { name: 'Published', value: statsData.publishedEntries.toString(), icon: Eye },
        { name: 'This Month', value: statsData.thisMonth.toString(), icon: Plus },
        { name: 'Total Views', value: statsData.totalViews.toString(), icon: BarChart3 },
      ]);

      setRecentEntries(entriesData.slice(0, 3));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={staggerItem}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Welcome back! Here's an overview of your timeline.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={staggerItem}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.name}
              variants={fadeInUp}
              className="card"
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-100 dark:bg-brand-900">
                    <stat.icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={staggerItem}>
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => (
            <motion.div key={action.name} variants={fadeInUp}>
              <Link
                href={action.href as any}
                className="group relative block p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg text-white ${action.color}`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {action.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {action.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Entries */}
      <motion.div variants={staggerItem}>
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Recent Entries
        </h2>
        <div className="card">
          {loading ? (
            <div className="animate-pulse space-y-4 py-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : recentEntries.length > 0 ? (
            <div className="space-y-4">
              {recentEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(entry.event_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <Link
                    href={`/admin/timeline/${entry.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link
                  href={"/admin/timeline" as any}
                  className="text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 text-sm font-medium"
                >
                  View all entries →
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                No entries yet
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Create your first timeline entry to get started.
              </p>
              <div className="mt-6">
                <Link
                  href="/admin/timeline/new"
                  className="btn btn-primary"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Entry
                </Link>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
