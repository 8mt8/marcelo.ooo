'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TimelineFilters } from '@/types/timeline';

interface TimelineFiltersProps {
  filters: TimelineFilters;
  onFiltersChange: (filters: TimelineFilters) => void;
  availableTags: string[];
}

export function TimelineFiltersComponent({ filters, onFiltersChange, availableTags }: TimelineFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const handleSearchChange = (search: string) => {
    onFiltersChange({ ...filters, search: search || undefined });
  };

  const handleTagToggle = (tag: string) => {
    const currentTags = filters.tags || [];
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag];
    
    onFiltersChange({ ...filters, tags: newTags.length > 0 ? newTags : undefined });
  };

  const handleYearChange = (year: number | null) => {
    onFiltersChange({ ...filters, year: year || undefined });
  };

  const handlePinnedChange = (isPinned: boolean | null) => {
    onFiltersChange({ ...filters, isPinned: isPinned !== null ? isPinned : undefined });
  };

  const clearAllFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = !!(filters.search || filters.tags?.length || filters.year || filters.isPinned !== undefined);

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search timeline entries..."
            className="input pl-10"
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'} flex items-center space-x-2`}
        >
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="ml-1 flex h-2 w-2 rounded-full bg-red-500" />
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="btn btn-ghost text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        )}
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="card space-y-6">
              {/* Tags Filter */}
              {availableTags.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          filters.tags?.includes(tag)
                            ? 'bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Year Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Year
                </label>
                <select
                  value={filters.year || ''}
                  onChange={(e) => handleYearChange(e.target.value ? parseInt(e.target.value) : null)}
                  className="input w-full max-w-xs"
                >
                  <option value="">All years</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pinned Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pinned Status
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="pinned"
                      checked={filters.isPinned === undefined}
                      onChange={() => handlePinnedChange(null)}
                      className="mr-2 text-brand-600 focus:ring-brand-500"
                    />
                    All entries
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="pinned"
                      checked={filters.isPinned === true}
                      onChange={() => handlePinnedChange(true)}
                      className="mr-2 text-brand-600 focus:ring-brand-500"
                    />
                    Pinned only
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="pinned"
                      checked={filters.isPinned === false}
                      onChange={() => handlePinnedChange(false)}
                      className="mr-2 text-brand-600 focus:ring-brand-500"
                    />
                    Not pinned
                  </label>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}