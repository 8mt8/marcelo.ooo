'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { TimelineEntryWithMedia } from '@/types/timeline';

interface ConstellationV2Props {
  entries: TimelineEntryWithMedia[];
}

export function ConstellationTimeline({ entries }: ConstellationV2Props) {
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntryWithMedia | null>(null);
  const [hoveredEntry, setHoveredEntry] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Sort entries by date (oldest first for top-to-bottom chronological)
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
  );

  // Generate positions in a zigzag pattern for visual interest
  const getStarPosition = (index: number) => {
    const verticalSpacing = 200; // Space between entries vertically
    const horizontalVariance = 30; // How much left/right movement
    const centerX = 50; // Center percentage
    
    // Create a gentle zigzag pattern
    const xOffset = Math.sin(index * 0.8) * horizontalVariance;
    const x = centerX + xOffset;
    const y = 150 + (index * verticalSpacing); // Start 150px from top
    
    return { x, y };
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-white dark:bg-black text-black dark:text-white relative"
    >
      {/* Subtle grid background */}
      <div 
        className="fixed inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800"
      >
        <div className="max-w-4xl mx-auto px-8 py-6">
          <h1 className="text-3xl font-light tracking-wide">Timeline Constellation</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Journey through time</p>
        </div>
      </motion.div>

      {/* Scrollable constellation container */}
      <div 
        className="relative max-w-4xl mx-auto px-8"
        style={{ height: `${sortedEntries.length * 200 + 400}px` }}
      >
        {/* Connecting line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {sortedEntries.map((_, index) => {
            if (index === 0) return null;
            const prevPos = getStarPosition(index - 1);
            const currPos = getStarPosition(index);
            
            return (
              <motion.line
                key={`line-${index}`}
                x1={`${prevPos.x}%`}
                y1={`${prevPos.y}px`}
                x2={`${currPos.x}%`}
                y2={`${currPos.y}px`}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: hoveredEntry ? 0.1 : 0.2
                }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="text-gray-400 dark:text-gray-600"
              />
            );
          })}
        </svg>

        {/* Stars/Nodes */}
        {sortedEntries.map((entry, index) => {
          const position = getStarPosition(index);
          const isHovered = hoveredEntry === entry.id;
          const isPinned = entry.is_pinned;
          
          return (
            <motion.div
              key={entry.id}
              className="absolute flex items-center gap-4"
              style={{
                left: position.x > 50 ? `${position.x}%` : 'auto',
                right: position.x <= 50 ? `${100 - position.x}%` : 'auto',
                top: `${position.y}px`,
                transform: 'translateX(' + (position.x > 50 ? '-100%' : '0%') + ')',
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: index * 0.05,
                type: 'spring',
                stiffness: 200
              }}
              onMouseEnter={() => setHoveredEntry(entry.id)}
              onMouseLeave={() => setHoveredEntry(null)}
            >
              {/* Title and date - always visible */}
              <motion.div
                className={`
                  ${position.x > 50 ? 'order-1 text-right' : 'order-2 text-left'}
                  cursor-pointer select-none
                `}
                animate={{
                  opacity: isHovered ? 1 : 0.7,
                  x: isHovered ? (position.x > 50 ? -5 : 5) : 0
                }}
                onClick={() => setSelectedEntry(entry)}
              >
                <h3 className="font-medium text-sm mb-1 max-w-[200px]">
                  {entry.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(entry.event_date).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
                {entry.tags && entry.tags.length > 0 && (
                  <div className="flex gap-1 mt-1 flex-wrap justify-end">
                    {entry.tags.slice(0, 2).map(tag => (
                      <span 
                        key={tag} 
                        className="text-xs px-1.5 py-0.5 border border-gray-300 dark:border-gray-700 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Star/Node */}
              <motion.div
                className={`
                  ${position.x > 50 ? 'order-2' : 'order-1'}
                  relative cursor-pointer
                `}
                animate={{
                  scale: isHovered ? 1.2 : 1,
                }}
                whileHover={{ scale: 1.3 }}
                onClick={() => setSelectedEntry(entry)}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    width: isPinned ? '24px' : '16px',
                    height: isPinned ? '24px' : '16px',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: isPinned 
                      ? 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
                      : 'radial-gradient(circle, rgba(0, 0, 0, 0.1) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: isHovered ? 2 : 1,
                    opacity: isHovered ? 0.5 : 0.3
                  }}
                />
                
                {/* Core star */}
                <div
                  className={`
                    relative z-10 rounded-full border-2
                    ${isPinned 
                      ? 'w-4 h-4 bg-blue-500 border-blue-500 dark:bg-blue-400 dark:border-blue-400' 
                      : 'w-3 h-3 bg-white dark:bg-black border-gray-400 dark:border-gray-600'
                    }
                  `}
                />

                {/* Pulse animation for pinned */}
                {isPinned && (
                  <motion.div
                    className="absolute inset-0 w-4 h-4 rounded-full border border-blue-400 dark:border-blue-500"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Entry Modal */}
      {selectedEntry && (
        <motion.div
          className="fixed inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedEntry(null)}
        >
          <motion.div
            className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-light mb-2">{selectedEntry.title}</h2>
                <p className="text-gray-600 dark:text-gray-400">{selectedEntry.summary}</p>
              </div>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-400 hover:text-black dark:hover:text-white transition-colors text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {new Date(selectedEntry.event_date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>

            {selectedEntry.tags && selectedEntry.tags.length > 0 && (
              <div className="flex gap-2 mb-6">
                {selectedEntry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs border border-gray-300 dark:border-gray-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {selectedEntry.body_md && (
              <div className="text-gray-700 dark:text-gray-300 prose prose-sm dark:prose-invert max-w-none">
                {selectedEntry.body_md}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* Scroll indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400 dark:text-gray-600 text-sm"
        >
          ↓ Scroll to explore ↓
        </motion.div>
      </motion.div>
    </div>
  );
}