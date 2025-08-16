import { supabase } from './supabase';
import type {
  TimelineEntry,
  TimelineEntryInsert,
  TimelineEntryUpdate,
  TimelineEntryWithMedia,
  TimelineMedia,
  TimelineMediaInsert,
  TimelineFilters,
  TimelineSortConfig,
} from '@/types/timeline';

// Utility function to generate slug from title
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/--+/g, '-') // Replace multiple hyphens with single
    .trim();
}

// Validate slug format and uniqueness
export async function validateSlug(slug: string, excludeId?: string): Promise<boolean> {
  // Check format
  const slugRegex = /^[a-z0-9-]+$/;
  if (!slugRegex.test(slug) || slug.length < 3) {
    return false;
  }

  // Check uniqueness
  let query = supabase
    .from('timeline_entries')
    .select('id')
    .eq('slug', slug);

  if (excludeId) {
    query = query.neq('id', excludeId);
  }

  const { data, error } = await query.single();
  
  if (error && error.code === 'PGRST116') {
    // No rows found - slug is unique
    return true;
  }
  
  return !data; // True if no existing entry found
}

// Get all timeline entries with optional filters
export async function getTimelineEntries(filters?: TimelineFilters, sort?: TimelineSortConfig) {
  let query = supabase
    .from('timeline_entries')
    .select(`
      *,
      timeline_media (
        id,
        url,
        alt,
        sort_order
      )
    `);

  // Apply filters
  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,summary.ilike.%${filters.search}%`);
  }

  if (filters?.tags && filters.tags.length > 0) {
    query = query.overlaps('tags', filters.tags);
  }

  if (filters?.year) {
    query = query.gte('event_date', `${filters.year}-01-01`)
                  .lt('event_date', `${filters.year + 1}-01-01`);
  }

  if (filters?.isPinned !== undefined) {
    query = query.eq('is_pinned', filters.isPinned);
  }

  // Apply sorting
  if (sort) {
    query = query.order(sort.column, { ascending: sort.ascending });
  } else {
    // Default sort order from PRD
    query = query.order('is_pinned', { ascending: false })
                  .order('pinned_order', { ascending: true })
                  .order('event_date', { ascending: false })
                  .order('created_at', { ascending: false });
  }

  const { data, error } = await query;

  if (error) throw error;

  // Transform to include media
  return (data as any[]).map(entry => ({
    ...entry,
    timeline_media: entry.timeline_media.sort((a: TimelineMedia, b: TimelineMedia) => 
      a.sort_order - b.sort_order
    )
  })) as TimelineEntryWithMedia[];
}

// Get single timeline entry by ID
export async function getTimelineEntry(id: string): Promise<TimelineEntryWithMedia | null> {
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
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return {
    ...data,
    timeline_media: data.timeline_media.sort((a: TimelineMedia, b: TimelineMedia) => 
      a.sort_order - b.sort_order
    )
  } as TimelineEntryWithMedia;
}

// Get single timeline entry by slug (for public pages)
export async function getTimelineEntryBySlug(slug: string): Promise<TimelineEntryWithMedia | null> {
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
    .eq('slug', slug)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return {
    ...data,
    timeline_media: data.timeline_media.sort((a: TimelineMedia, b: TimelineMedia) => 
      a.sort_order - b.sort_order
    )
  } as TimelineEntryWithMedia;
}

// Create new timeline entry
export async function createTimelineEntry(entry: TimelineEntryInsert): Promise<TimelineEntry> {
  // Auto-generate slug if not provided
  if (!entry.slug) {
    entry.slug = generateSlug(entry.title);
  }

  // Validate slug
  const isValidSlug = await validateSlug(entry.slug);
  if (!isValidSlug) {
    // Try adding a timestamp suffix
    entry.slug = `${entry.slug}-${Date.now()}`;
  }

  const { data, error } = await supabase
    .from('timeline_entries')
    .insert(entry)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update timeline entry
export async function updateTimelineEntry(id: string, updates: TimelineEntryUpdate): Promise<TimelineEntry> {
  // Validate slug if being updated
  if (updates.slug) {
    const isValidSlug = await validateSlug(updates.slug, id);
    if (!isValidSlug) {
      throw new Error('Slug is invalid or already in use');
    }
  }

  const { data, error } = await supabase
    .from('timeline_entries')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete timeline entry
export async function deleteTimelineEntry(id: string): Promise<void> {
  const { error } = await supabase
    .from('timeline_entries')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Add media to timeline entry
export async function addTimelineMedia(media: TimelineMediaInsert): Promise<TimelineMedia> {
  const { data, error } = await supabase
    .from('timeline_media')
    .insert(media)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update media sort order
export async function updateMediaSortOrder(mediaId: string, sortOrder: number): Promise<void> {
  const { error } = await supabase
    .from('timeline_media')
    .update({ sort_order: sortOrder })
    .eq('id', mediaId);

  if (error) throw error;
}

// Delete timeline media
export async function deleteTimelineMedia(mediaId: string): Promise<void> {
  const { error } = await supabase
    .from('timeline_media')
    .delete()
    .eq('id', mediaId);

  if (error) throw error;
}

// Get timeline statistics for dashboard
export async function getTimelineStats() {
  const [entriesResult, thisMonthResult] = await Promise.all([
    // Total entries
    supabase
      .from('timeline_entries')
      .select('id', { count: 'exact', head: true }),
    
    // This month's entries
    supabase
      .from('timeline_entries')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
  ]);

  if (entriesResult.error) throw entriesResult.error;
  if (thisMonthResult.error) throw thisMonthResult.error;

  return {
    totalEntries: entriesResult.count || 0,
    publishedEntries: entriesResult.count || 0, // All entries are published in simplified model
    thisMonth: thisMonthResult.count || 0,
    totalViews: 0, // Placeholder for future analytics
  };
}