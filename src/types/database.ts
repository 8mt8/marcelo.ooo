export interface Database {
  public: {
    Tables: {
      timeline_entries: {
        Row: {
          id: string;
          owner_id: string;
          slug: string;
          title: string;
          summary: string | null;
          body_md: string | null;
          event_date: string;
          event_end_date: string | null;
          tags: string[];
          cover_url: string | null;
          is_pinned: boolean;
          pinned_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id?: string;
          slug: string;
          title: string;
          summary?: string | null;
          body_md?: string | null;
          event_date: string;
          event_end_date?: string | null;
          tags?: string[];
          cover_url?: string | null;
          is_pinned?: boolean;
          pinned_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          slug?: string;
          title?: string;
          summary?: string | null;
          body_md?: string | null;
          event_date?: string;
          event_end_date?: string | null;
          tags?: string[];
          cover_url?: string | null;
          is_pinned?: boolean;
          pinned_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      timeline_media: {
        Row: {
          id: string;
          entry_id: string;
          url: string;
          alt: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          entry_id: string;
          url: string;
          alt?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          entry_id?: string;
          url?: string;
          alt?: string | null;
          sort_order?: number;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}