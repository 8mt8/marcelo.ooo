-- Enable RLS
alter default privileges revoke execute on functions from public;

-- Create timeline_entries table
create table public.timeline_entries (
    id uuid default gen_random_uuid() primary key,
    owner_id uuid not null references auth.users(id) on delete cascade,
    slug text unique not null,
    title text not null,
    summary text,
    body_md text,
    event_date date not null,
    event_end_date date,
    tags text[] default '{}',
    cover_url text,
    is_pinned boolean default false,
    pinned_order int default 0,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    
    constraint slug_format check (slug ~ '^[a-z0-9-]+$' and length(slug) >= 3)
);

-- Create indexes for timeline_entries
create index timeline_entries_event_date_idx on public.timeline_entries (event_date desc);
create index timeline_entries_pinned_idx on public.timeline_entries (is_pinned desc, pinned_order asc, event_date desc);
create index timeline_entries_slug_idx on public.timeline_entries (slug);
create index timeline_entries_owner_id_idx on public.timeline_entries (owner_id);
create index timeline_entries_tags_idx on public.timeline_entries using gin (tags);

-- Create timeline_media table
create table public.timeline_media (
    id uuid default gen_random_uuid() primary key,
    entry_id uuid not null references public.timeline_entries(id) on delete cascade,
    url text not null,
    alt text,
    sort_order int default 0,
    created_at timestamptz default now()
);

-- Create indexes for timeline_media
create index timeline_media_entry_id_idx on public.timeline_media (entry_id);
create index timeline_media_sort_order_idx on public.timeline_media (entry_id, sort_order);

-- Function to automatically set owner_id
create or replace function public.fn_set_owner_id()
returns trigger
security definer
language plpgsql
as $$
begin
    if new.owner_id is null then
        new.owner_id := auth.uid();
    end if;
    return new;
end;
$$;

-- Function to update updated_at timestamp
create or replace function public.fn_touch_updated_at()
returns trigger
security definer
language plpgsql
as $$
begin
    new.updated_at := now();
    return new;
end;
$$;

-- Create triggers
create trigger tr_timeline_entries_set_owner_id
    before insert on public.timeline_entries
    for each row execute procedure public.fn_set_owner_id();

create trigger tr_timeline_entries_updated_at
    before update on public.timeline_entries
    for each row execute procedure public.fn_touch_updated_at();

-- Enable RLS
alter table public.timeline_entries enable row level security;
alter table public.timeline_media enable row level security;