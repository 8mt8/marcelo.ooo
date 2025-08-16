'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Save, 
  ArrowLeft, 
  Calendar, 
  Pin, 
  Tag, 
  Upload,
  Image as ImageIcon,
  X,
  Plus
} from 'lucide-react';
import { MarkdownEditor } from '@/components/ui/markdown-editor';
import { 
  createTimelineEntry, 
  updateTimelineEntry,
  getTimelineEntry,
  generateSlug,
  validateSlug
} from '@/lib/timeline-service';
import { uploadFile, validateFile } from '@/lib/storage-service';
import { addTimelineMedia } from '@/lib/timeline-service';
import type { TimelineEntryWithMedia, TimelineEntryFormData } from '@/types/timeline';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

interface TimelineEditorProps {
  entryId?: string;
  initialData?: TimelineEntryWithMedia;
}

export function TimelineEditor({ entryId, initialData }: TimelineEditorProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [formData, setFormData] = useState<TimelineEntryFormData>({
    title: '',
    summary: '',
    body_md: '',
    event_date: '',
    event_end_date: '',
    tags: [],
    cover_url: '',
    is_pinned: false,
    pinned_order: 0,
  });

  const [slug, setSlug] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [coverUpload, setCoverUpload] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>('');

  // Load existing entry data
  useEffect(() => {
    if (entryId && !initialData) {
      loadEntry();
    } else if (initialData) {
      populateForm(initialData);
    }
  }, [entryId, initialData]);

  const loadEntry = async () => {
    if (!entryId) return;
    
    setLoading(true);
    try {
      const entry = await getTimelineEntry(entryId);
      if (entry) {
        populateForm(entry);
      } else {
        setError('Entry not found');
      }
    } catch (err) {
      setError('Failed to load entry');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const populateForm = (entry: TimelineEntryWithMedia) => {
    setFormData({
      title: entry.title,
      summary: entry.summary || '',
      body_md: entry.body_md || '',
      event_date: entry.event_date,
      event_end_date: entry.event_end_date || '',
      tags: entry.tags,
      cover_url: entry.cover_url || '',
      is_pinned: entry.is_pinned,
      pinned_order: entry.pinned_order,
    });
    setSlug(entry.slug);
    setCoverPreview(entry.cover_url || '');
  };

  // Generate slug from title
  useEffect(() => {
    if (!entryId && formData.title && !slug) {
      setSlug(generateSlug(formData.title));
    }
  }, [formData.title, entryId, slug]);

  const handleInputChange = (field: keyof TimelineEntryFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase();
      if (!formData.tags.includes(newTag)) {
        handleInputChange('tags', [...formData.tags, newTag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags.filter(tag => tag !== tagToRemove));
  };

  const handleCoverUpload = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      setError(validation.error!);
      return;
    }

    setCoverUpload(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setCoverPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      // Validate required fields
      if (!formData.title || !formData.event_date) {
        setError('Please fill in all required fields');
        return;
      }

      // Validate slug
      if (!entryId) {
        const isValidSlug = await validateSlug(slug);
        if (!isValidSlug) {
          setError('Slug is invalid or already in use');
          return;
        }
      }

      let coverUrl = formData.cover_url;

      // Create or update entry
      let entry;
      if (entryId) {
        // Update existing entry
        entry = await updateTimelineEntry(entryId, {
          ...formData,
          slug,
          cover_url: coverUrl,
        });
      } else {
        // Create new entry
        entry = await createTimelineEntry({
          ...formData,
          slug,
          cover_url: coverUrl,
        });
      }

      // Upload cover image if provided
      if (coverUpload && entry.id) {
        try {
          const uploadResult = await uploadFile(coverUpload, entry.id, 'covers');
          await updateTimelineEntry(entry.id, { cover_url: uploadResult.url });
        } catch (uploadError) {
          console.error('Cover upload failed:', uploadError);
          // Continue anyway - the entry was created successfully
        }
      }

      // Redirect to timeline list
      router.push('/admin/timeline');
    } catch (err) {
      setError('Failed to save entry. Please try again.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <motion.form
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="btn btn-ghost p-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {entryId ? 'Edit Entry' : 'New Timeline Entry'}
            </h1>
            {slug && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Slug: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{slug}</code>
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary flex items-center space-x-2"
        >
          {saving ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>{saving ? 'Saving...' : 'Save Entry'}</span>
        </button>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-4"
        >
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <motion.div variants={staggerItem}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Title *
            </label>
            <input
              type="text"
              required
              className="input text-lg"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Enter timeline entry title"
            />
          </motion.div>

          {/* Summary */}
          <motion.div variants={staggerItem}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Summary
            </label>
            <textarea
              className="input"
              rows={3}
              value={formData.summary}
              onChange={(e) => handleInputChange('summary', e.target.value)}
              placeholder="Brief summary of this entry (1-3 sentences)"
            />
          </motion.div>

          {/* Content */}
          <motion.div variants={staggerItem}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Content
            </label>
            <MarkdownEditor
              value={formData.body_md}
              onChange={(value) => handleInputChange('body_md', value)}
              placeholder="Write your timeline entry content in Markdown..."
            />
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Dates */}
          <motion.div variants={staggerItem} className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="h-5 w-5 text-gray-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Dates</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Event Date *
                </label>
                <input
                  type="date"
                  required
                  className="input"
                  value={formData.event_date}
                  onChange={(e) => handleInputChange('event_date', e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End Date (optional)
                </label>
                <input
                  type="date"
                  className="input"
                  value={formData.event_end_date}
                  onChange={(e) => handleInputChange('event_end_date', e.target.value)}
                />
              </div>
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div variants={staggerItem} className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Tag className="h-5 w-5 text-gray-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Tags</h3>
            </div>
            
            <div className="space-y-3">
              <input
                type="text"
                className="input text-sm"
                placeholder="Add tag (press Enter)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
              
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-200"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-200"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Cover Image */}
          <motion.div variants={staggerItem} className="card">
            <div className="flex items-center space-x-2 mb-4">
              <ImageIcon className="h-5 w-5 text-gray-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Cover Image</h3>
            </div>
            
            <div className="space-y-3">
              {coverPreview && (
                <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img
                    src={coverPreview}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <label className="btn btn-secondary w-full cursor-pointer flex items-center justify-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>Upload Cover Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleCoverUpload(e.target.files[0])}
                />
              </label>
            </div>
          </motion.div>

          {/* Pinned */}
          <motion.div variants={staggerItem} className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Pin className="h-5 w-5 text-gray-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Pinned</h3>
            </div>
            
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2 text-brand-600 focus:ring-brand-500"
                  checked={formData.is_pinned}
                  onChange={(e) => handleInputChange('is_pinned', e.target.checked)}
                />
                Pin this entry to the top
              </label>
              
              {formData.is_pinned && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Pin Order
                  </label>
                  <input
                    type="number"
                    className="input"
                    min="0"
                    value={formData.pinned_order}
                    onChange={(e) => handleInputChange('pinned_order', parseInt(e.target.value) || 0)}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Lower numbers appear first
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.form>
  );
}