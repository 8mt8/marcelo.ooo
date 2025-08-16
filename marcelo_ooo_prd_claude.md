# PRD – marcelo.ooo (v2) – Timeline + Supabase

## Overview
This is a personal website project built with **Next.js (App Router + TypeScript)**, **TailwindCSS**, **Framer Motion**, and **Supabase** (Auth, Postgres, Storage). The main feature is a **live timeline** editable through an admin panel, where the public can only view published entries. Additional sections for **Projects/Mini‑cases**, **Recommendations (books/movies/apps)**, and **Business Ideas** will initially use static JSON but should be easy to migrate to Supabase later.

---

## Goals & KPIs
**Goals:**
- Showcase my personal history with an editable timeline that will remain active indefinitely.
- Share lessons from projects and ideas, and display my recommendations.

**Soft KPIs:**
- Average time on page > 90 seconds.
- 40%+ of sessions visit at least 2 sections.
- 25%+ click-through to timeline entry details.
- Publish a new entry from the admin panel in under 2 minutes.

---

## Scope (MVP)
**Includes:**
- Public timeline: ordered by date and “pinned” items.
- Admin `/admin`: CRUD for entries, image upload to Supabase Storage, draft/published states.
- Public sections: `/projects`, `/recs`, `/ideas` (static JSON for now).
- Supabase Auth with Email+Password for a single admin user.
- RLS: public can read only published entries; admin can create/edit/delete.

**Excludes (post‑MVP):**
- Challenges, map of experiences, blog, complex easter eggs, multi-language, full-text search.

---

## Architecture & Stack
- **Frontend:** Next.js (App Router) + TypeScript, TailwindCSS, Framer Motion.
- **Backend:** Supabase (Postgres + Auth + Storage).
- **Deploy:** Vercel (domain `marcelo.ooo`).
- **Data:** Timeline in Postgres/Storage; Projects/Recs/Ideas in JSON.

---

## Routes
- `/` → Timeline (list + modal/detail or dedicated page per slug).
- `/projects` → Cards + detail `[slug]` (JSON for now).
- `/recs` → Tabs (books/movies/apps) (JSON for now).
- `/ideas` → List with statuses (JSON for now).
- `/admin` → Timeline dashboard (login required).
- `/admin/timeline` → List view with filters.
- `/admin/timeline/new` and `/admin/timeline/[id]` → Editor.

---

## Database Model (Supabase)

### Tables

#### `timeline_entries`
- `id` uuid pk default `gen_random_uuid()`
- `owner_id` uuid not null (fk to `auth.users.id`)
- `slug` text unique not null
- `title` text not null
- `summary` text
- `body_md` text
- `event_date` date not null
- `event_end_date` date null
- `tags` text[] default '{}'
- `cover_url` text
- `status` text check in ('draft','published','archived') default 'draft'
- `is_pinned` boolean default false
- `pinned_order` int default 0
- `created_at` timestamptz default now()
- `updated_at` timestamptz default now()

**Indexes:** `(status,event_date desc)`, `(is_pinned desc, pinned_order asc, event_date desc)`, `slug unique`.

#### `timeline_media`
- `id` uuid pk default `gen_random_uuid()`
- `entry_id` uuid not null references `timeline_entries(id)` on delete cascade
- `url` text not null
- `alt` text
- `sort_order` int default 0
- `created_at` timestamptz default now()

### Functions/Triggers
- `fn_set_owner_id()` → before insert, set `owner_id = auth.uid()` if null.
- `fn_touch_updated_at()` → before update, set `updated_at = now()`.

### RLS Policies
- **timeline_entries:**
  - Public read: `status = 'published'`.
  - Owner CRUD: `owner_id = auth.uid()`.
- **timeline_media:**
  - Public read if parent is published.
  - Owner CRUD if parent’s `owner_id = auth.uid()`.

### Storage
- Bucket: `timeline` (public read). Path: `entries/{entry_id}/{filename}`.
- Storage policies:
  - Public read for `bucket_id = 'timeline'`.
  - Insert/Update/Delete allowed only for authenticated user.

---

## Public Timeline Behavior
- Sort order: `is_pinned desc`, `pinned_order asc`, `event_date desc`, `created_at desc`.
- Card: cover, title, date, summary.
- Detail: render `body_md` (Markdown) + gallery (`timeline_media` sorted by `sort_order`).
- Optional filters by tag/year.

---

## Admin UX
- Table view with search (title), filters (status/year/tags), and status badges.
- Editor:
  - Title → slug auto-generated.
  - Date(s) pickers.
  - Summary 1–3 lines.
  - Body in Markdown editor + live preview.
  - Tags as chips.
  - Cover image upload.
  - Gallery upload (multi, reorder, delete).
  - Status (draft/published) + pinned controls.
  - Actions: Save, Publish/Unpublish, Archive, Delete.

---

## UI Requirements
- **Public:** `TimelineList`, `TimelineCard`, `TimelineDetail`.
- **Admin:** `AdminTable`, `AdminEditor`, `ImageGrid` (gallery reorder).
- Theme toggle (light/dark).
- Responsive and accessible.

---

## Default Choices
- Body format: **Markdown**.
- Gallery: **timeline_media table** (not JSONB).
- Rendering: **SSR** for instant changes.
- Tags: free `text[]`.

---

## Prompt for Claude Code

**Instructions for Claude:**
```
Context: I want to build marcelo.ooo, a personal website in Next.js (App Router + TypeScript, TailwindCSS, Framer Motion) connected to Supabase (Auth, Postgres, Storage). The main feature is a live timeline editable from an admin panel; the public can only view published entries. Additional sections for Projects/Mini‑cases, Recommendations, and Ideas will be in JSON for now. This is the official PRD (included above).

Task: Before generating any code, create an extremely detailed step-by-step plan (checklist) with:
1. Packages to install.
2. Files and folders to create.
3. Routes and components (public/admin).
4. Hooks/helpers for Supabase and uploads.
5. SQL migrations for Supabase tables, triggers, RLS policies, and Storage policies.
6. Deployment and environment variable setup.

Divide into milestones. For each milestone, specify exactly which files to generate and in what order to minimize errors. After showing the plan, wait for my confirmation before starting with Milestone 1.

Requirements:
- Generate SQL migrations for `timeline_entries` and `timeline_media` with RLS.
- Create `timeline` bucket and Storage policies.
- Configure Next.js with TailwindCSS and fonts.
- Implement `/admin` with login, list, and editor (form + Storage upload + sort_order).
- Implement public timeline SSR (`/` list, `/timeline/[slug]` detail rendering Markdown).
- Add light/dark theme toggle and animations.
- Configure environment variables and deploy to Vercel.
- Provide a QA checklist (RLS, sorting, uploads, unique slugs).

Output style: Markdown with clear sections, numbered lists, and code blocks. Do not omit any critical step (env setup, imports, providers, route guards). When starting the code phase, work in small, testable modules.
```
---

## Recommended Before Starting
If not stated otherwise, proceed with these defaults:
- **Markdown** for body content.
- **timeline_media** table for galleries.
- **SSR** rendering.
- **Free text[]** tags.
- **Email+Password** authentication for a single admin user.
