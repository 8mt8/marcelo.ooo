'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';

type Category = 'book' | 'movie' | 'app' | 'music' | 'podcast';

interface Recommendation {
  id: string;
  type: Category;
  title: string;
  author_creator: string;
  summary: string;
  review_md: string;
  rating: number;
  url: string;
  tags: string[];
  date_consumed: string;
}

const categoryIcons: Record<Category, string> = {
  book: '📚',
  movie: '🎬',
  app: '💻',
  music: '🎵',
  podcast: '🎙️'
};

export default function RecommendationsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('book');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function fetchRecommendations() {
      const { data, error } = await supabase
        .from('recommendations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching recommendations:', error);
      } else {
        setRecommendations(data || []);
      }
      setLoading(false);
    }

    fetchRecommendations();
  }, [supabase]);

  const categories = Array.from(new Set(recommendations.map(r => r.type))) as Category[];
  const activeItems = recommendations.filter(r => r.type === activeCategory);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? 'text-blue-500' : 'text-gray-300 dark:text-gray-700'}>
        ★
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-light text-gray-900 dark:text-white">
            Recommendations
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Things I genuinely love and recommend
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-2 py-4 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all
                  ${activeCategory === category
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
                  }
                `}
              >
                <span className="mr-2">{categoryIcons[category]}</span>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">Loading recommendations...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {activeItems.map((item, index: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
              >
                {/* Title & Author/Creator */}
                <div className="mb-3">
                  <h3 className="font-medium text-lg text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  {item.author_creator && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {item.author_creator}
                    </p>
                  )}
                </div>

                {/* Rating */}
                {item.rating && (
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(item.rating)}
                  </div>
                )}

                {/* Summary */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {item.summary}
                </p>

                {/* Review */}
                {item.review_md && (
                  <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                      "{item.review_md}"
                    </p>
                  </div>
                )}

                {/* Tags */}
                {item.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-700 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Link */}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    View →
                  </a>
                )}

                {/* Date */}
                {item.date_consumed && (
                  <p className="text-xs text-gray-400 dark:text-gray-600 mt-4">
                    {item.type === 'book' ? 'Read: ' : 
                     item.type === 'movie' ? 'Watched: ' : 
                     item.type === 'podcast' ? 'Listened: ' : 
                     'Tried: '}{item.date_consumed}
                  </p>
                )}
              </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Add New Recommendation Hint */}
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Recommendations are loaded from Supabase database.<br />
          To add new ones, use the SQL editor in your Supabase dashboard.
        </p>
      </div>
    </div>
  );
}