import { Database } from './database';

export type TimelineEntry = Database['public']['Tables']['timeline_entries']['Row'];
export type TimelineEntryInsert = Database['public']['Tables']['timeline_entries']['Insert'];
export type TimelineEntryUpdate = Database['public']['Tables']['timeline_entries']['Update'];

export type TimelineMedia = Database['public']['Tables']['timeline_media']['Row'];
export type TimelineMediaInsert = Database['public']['Tables']['timeline_media']['Insert'];
export type TimelineMediaUpdate = Database['public']['Tables']['timeline_media']['Update'];

// Enhanced types with related data
export interface TimelineEntryWithMedia extends TimelineEntry {
  timeline_media: TimelineMedia[];
}

// Form data types
export interface TimelineEntryFormData {
  title: string;
  summary: string;
  body_md: string;
  event_date: string;
  event_end_date?: string;
  tags: string[];
  cover_url?: string;
  is_pinned: boolean;
  pinned_order: number;
}

// Filter types
export interface TimelineFilters {
  search?: string;
  tags?: string[];
  year?: number;
  isPinned?: boolean;
}

// Sort options
export type TimelineSortOption = 
  | 'event_date_desc' 
  | 'event_date_asc' 
  | 'created_at_desc' 
  | 'created_at_asc'
  | 'title_asc'
  | 'title_desc';

export interface TimelineSortConfig {
  column: string;
  ascending: boolean;
}