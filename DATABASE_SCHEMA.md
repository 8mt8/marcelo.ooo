# Database Schema Documentation

This file documents the complete Supabase database structure for marcelo.ooo

## Current Tables

### 1. `timeline_entries`
Main table for timeline events/entries.

| Column | Type | Constraints | Description |
|--------|------|------------|-------------|
| id | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier |
| owner_id | uuid | NOT NULL, FK → auth.users(id) | Owner of the entry |
| slug | text | UNIQUE, NOT NULL | URL-friendly identifier |
| title | text | NOT NULL | Entry title |
| summary | text | NULL | Brief description |
| body_md | text | NULL | Full content in Markdown |
| event_date | date | NOT NULL | When the event occurred |
| event_end_date | date | NULL | End date for multi-day events |
| tags | text[] | DEFAULT '{}' | Array of tags |
| cover_url | text | NULL | Cover image URL |
| is_pinned | boolean | DEFAULT false | Whether entry is featured |
| pinned_order | int | DEFAULT 0 | Order among pinned entries |
| created_at | timestamptz | DEFAULT now() | Creation timestamp |
| updated_at | timestamptz | DEFAULT now() | Last update timestamp |

**Indexes:**
- `timeline_entries_event_date_idx` on (event_date DESC)
- `timeline_entries_pinned_idx` on (is_pinned DESC, pinned_order ASC, event_date DESC)
- `timeline_entries_slug_idx` on (slug)
- `timeline_entries_owner_id_idx` on (owner_id)
- `timeline_entries_tags_idx` on tags using GIN

**Triggers:**
- `tr_timeline_entries_set_owner_id` - Auto-sets owner_id on insert
- `tr_timeline_entries_updated_at` - Updates updated_at on update

### 2. `timeline_media`
Media attachments for timeline entries.

| Column | Type | Constraints | Description |
|--------|------|------------|-------------|
| id | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier |
| entry_id | uuid | NOT NULL, FK → timeline_entries(id) ON DELETE CASCADE | Parent entry |
| url | text | NOT NULL | Media file URL |
| alt | text | NULL | Alt text for accessibility |
| sort_order | int | DEFAULT 0 | Display order |
| created_at | timestamptz | DEFAULT now() | Creation timestamp |

**Indexes:**
- `timeline_media_entry_id_idx` on (entry_id)
- `timeline_media_sort_order_idx` on (entry_id, sort_order)

## Row Level Security (RLS) Policies

### timeline_entries
- **SELECT**: Everyone can read all entries (public timeline)
- **INSERT**: Only authenticated users can insert (owner_id must match auth.uid())
- **UPDATE**: Only owner can update their entries
- **DELETE**: Only owner can delete their entries

### timeline_media
- **SELECT**: Everyone can read if parent entry exists
- **INSERT**: Only entry owner can add media
- **UPDATE**: Only entry owner can update media
- **DELETE**: Only entry owner can delete media

## Storage Buckets

### `timeline` bucket
- **Public**: Yes
- **File size limit**: 10MB
- **Allowed MIME types**: image/jpeg, image/png, image/webp, image/gif, video/mp4, video/webm
- **Folder structure**: `/entries/{entry_id}/{filename}`

**Storage Policies:**
- Public read access for all files
- Authenticated users can upload to `/entries/` folder
- Users can update/delete their own files

## Functions

### `fn_set_owner_id()`
Automatically sets owner_id to auth.uid() on insert if not provided.

### `fn_touch_updated_at()`
Automatically updates updated_at timestamp on row update.

## Proposed New Tables (Not Yet Implemented)

### 3. `recommendations` (For Books, Movies, Apps)
```sql
create table public.recommendations (
    id uuid default gen_random_uuid() primary key,
    owner_id uuid not null references auth.users(id) on delete cascade,
    type text not null check (type in ('book', 'movie', 'app', 'music', 'podcast', 'article')),
    title text not null,
    author_creator text,
    summary text,
    review_md text,
    rating int check (rating >= 1 and rating <= 5),
    url text,
    image_url text,
    tags text[] default '{}',
    date_consumed date,
    is_featured boolean default false,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
```

### 4. `projects` (For Portfolio Projects)
```sql
create table public.projects (
    id uuid default gen_random_uuid() primary key,
    owner_id uuid not null references auth.users(id) on delete cascade,
    slug text unique not null,
    title text not null,
    summary text,
    description_md text,
    tech_stack text[] default '{}',
    github_url text,
    live_url text,
    cover_url text,
    status text check (status in ('planning', 'in_progress', 'completed', 'archived')),
    start_date date,
    end_date date,
    is_featured boolean default false,
    sort_order int default 0,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
```

### 5. `ideas` (For Business/Project Ideas)
```sql
create table public.ideas (
    id uuid default gen_random_uuid() primary key,
    owner_id uuid not null references auth.users(id) on delete cascade,
    title text not null,
    pitch text not null,
    description_md text,
    category text,
    status text check (status in ('concept', 'researching', 'validated', 'building', 'abandoned', 'completed')),
    feasibility_score int check (feasibility_score >= 1 and feasibility_score <= 10),
    interest_score int check (interest_score >= 1 and interest_score <= 10),
    tags text[] default '{}',
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
```

## How to Add These Tables

To implement the new tables (recommendations, projects, ideas), create a new migration file:

```bash
# In Supabase Dashboard SQL Editor, run the SQL from the proposed tables above
# Or create a new migration file locally
```

## Current User Flow

1. **Public Users**: Can view all timeline entries and media
2. **Admin User** (you): Can create, update, delete entries through `/admin` panel
3. **Authentication**: Email/password through Supabase Auth
4. **File Uploads**: Through Supabase Storage to `timeline` bucket

## Environment Variables Required

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```