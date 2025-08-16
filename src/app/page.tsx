'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-12"
      >
        {/* Hero Section */}
        <motion.section variants={staggerItem} className="text-center space-y-6">
          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl"
          >
            Welcome to my{' '}
            <span className="text-gradient">journey</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300"
          >
            This is my personal timeline where I share my experiences, projects, and lessons learned along the way.
          </motion.p>
        </motion.section>

        {/* Timeline Preview */}
        <motion.section variants={staggerItem} className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest Timeline Entries</h2>
          
          {/* Placeholder for timeline entries */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="card group cursor-pointer transition-all hover:shadow-md"
              >
                <div className="aspect-video rounded-lg bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-900 dark:to-brand-800 mb-4"></div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-brand-600 dark:text-brand-400 font-medium">
                      Dec 2024
                    </span>
                    <div className="flex gap-1">
                      <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                        project
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    Sample Timeline Entry {i + 1}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                    This is a placeholder for a timeline entry. In the final version, this will show real content from your timeline.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Quick Links */}
        <motion.section variants={staggerItem} className="grid gap-6 md:grid-cols-3">
          <motion.div
            variants={fadeInUp}
            className="card text-center group hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              Projects
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Explore my featured projects and case studies
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="card text-center group hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              Recommendations
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Books, movies, and apps I recommend
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="card text-center group hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              Ideas
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Business ideas and concepts I'm exploring
            </p>
          </motion.div>
        </motion.section>
      </motion.div>
    </div>
  );
}