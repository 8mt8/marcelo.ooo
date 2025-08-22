-- Create recommendations table for books, movies, apps, etc.
create table public.recommendations (
    id uuid default gen_random_uuid() primary key,
    owner_id uuid not null references auth.users(id) on delete cascade,
    type text not null check (type in ('book', 'movie', 'app', 'music', 'podcast', 'article')),
    title text not null,
    author_creator text, -- author for books, director for movies, developer for apps, etc.
    summary text,
    review_md text,
    rating int check (rating >= 1 and rating <= 5),
    url text,
    image_url text,
    tags text[] default '{}',
    date_consumed date, -- date read, watched, etc.
    is_featured boolean default false,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Create indexes for recommendations
create index recommendations_type_idx on public.recommendations (type);
create index recommendations_owner_id_idx on public.recommendations (owner_id);
create index recommendations_tags_idx on public.recommendations using gin (tags);
create index recommendations_featured_idx on public.recommendations (is_featured desc, created_at desc);

-- Add the same triggers as timeline entries
create trigger tr_recommendations_set_owner_id
    before insert on public.recommendations
    for each row execute procedure public.fn_set_owner_id();

create trigger tr_recommendations_updated_at
    before update on public.recommendations
    for each row execute procedure public.fn_touch_updated_at();

-- Enable RLS
alter table public.recommendations enable row level security;

-- RLS Policies for recommendations
create policy "Recommendations are viewable by everyone"
    on public.recommendations
    for select
    using (true);

create policy "Recommendations are insertable by owner"
    on public.recommendations
    for insert
    with check (auth.uid() = owner_id);

create policy "Recommendations are updatable by owner"
    on public.recommendations
    for update
    using (auth.uid() = owner_id);

create policy "Recommendations are deletable by owner"
    on public.recommendations
    for delete
    using (auth.uid() = owner_id);

-- Insert your recommendation data
-- (Replace with your actual user ID - you can find it in auth.users table)
-- For now, I'll use a placeholder - you'll need to update this with your actual user ID

-- First, let's see what your user ID is:
-- SELECT id, email FROM auth.users LIMIT 1;

-- Books
insert into public.recommendations (type, title, author_creator, summary, review_md, rating, tags, date_consumed, url) values
('book', 'The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 'Essential reading for any developer. Timeless advice on becoming a better programmer.', 'This book fundamentally changed how I approach software development. The concepts of DRY, orthogonality, and being a catalyst for change have stuck with me.', 5, array['programming', 'career', 'classic'], '2023-06-01', 'https://pragprog.com/titles/tpp20/'),

('book', 'Atomic Habits', 'James Clear', 'How tiny changes can lead to remarkable results. A practical guide to building good habits.', 'The 1% improvement concept is powerful. I''ve applied this to coding - getting 1% better each day compounds incredibly over time.', 5, array['productivity', 'self-improvement', 'habits'], '2022-03-01', null),

('book', 'Design Patterns', 'Gang of Four', 'The classic book on reusable object-oriented software patterns.', 'Dense but invaluable. Finally understood why certain patterns exist and when to actually use them.', 4, array['programming', 'architecture', 'patterns'], '2023-01-01', null),

('book', 'The Dip', 'Seth Godin', 'A short, powerful book about knowing when to quit and when to stick.', 'Short and profound. The concept of strategic quitting changed how I think about projects and commitments. Sometimes quitting is the smartest move to free up resources for what really matters.', 5, array['strategy', 'decision-making', 'career', 'short-read'], '2023-09-01', null),

('book', 'The Almanack of Naval Ravikant', 'Eric Jorgenson', 'A collection of Naval''s wisdom on wealth and happiness.', 'Naval''s ideas on leverage are game-changing. Code as leverage, media as leverage, capital as leverage - understanding these multipliers is essential for anyone building in the modern world. The section on specific knowledge is gold.', 5, array['philosophy', 'wealth', 'leverage', 'wisdom'], '2024-02-01', 'https://www.navalmanack.com/');

-- Movies
insert into public.recommendations (type, title, author_creator, summary, review_md, rating, tags, date_consumed) values
('movie', 'The Social Network', 'David Fincher', 'The founding of Facebook and the drama that followed.', 'As a developer, this movie hits different. The coding scenes are actually realistic, and the startup dynamics are spot-on.', 5, array['tech', 'drama', 'startup'], '2023-08-01'),

('movie', 'Ex Machina', 'Alex Garland', 'A programmer is invited to test an advanced AI.', 'Thought-provoking exploration of consciousness and AI. Makes you think about the ethical implications of what we''re building.', 5, array['sci-fi', 'AI', 'thriller'], '2024-01-01'),

('movie', 'Inception', 'Christopher Nolan', 'A thief who enters people''s dreams to steal secrets.', 'The nested layers remind me of debugging complex async code. Mind-bending and rewatchable.', 5, array['sci-fi', 'mind-bending', 'action'], '2023-12-01');

-- Apps
insert into public.recommendations (type, title, author_creator, summary, review_md, rating, tags, url) values
('app', 'Raycast', 'Raycast Inc.', 'Supercharged productivity tool for Mac. Like Spotlight on steroids.', 'Game changer for productivity. The extensions ecosystem is incredible. I use it 100+ times a day.', 5, array['productivity', 'mac', 'developer-tools'], 'https://raycast.com'),

('app', 'Linear', 'Linear Inc.', 'The best project management tool for software teams.', 'Fast, keyboard-driven, and actually enjoyable to use. Makes Jira feel ancient.', 5, array['productivity', 'project-management', 'team'], 'https://linear.app'),

('app', 'Arc Browser', 'The Browser Company', 'A browser that''s actually been reimagined for modern use.', 'Spaces and sidebar tabs changed how I work. Takes time to adjust but worth it.', 4, array['browser', 'productivity', 'innovative'], 'https://arc.net'),

('app', 'Obsidian', 'Obsidian', 'A powerful knowledge base that works on local Markdown files.', 'My second brain. The graph view and bidirectional linking are perfect for connecting ideas.', 5, array['note-taking', 'knowledge', 'markdown'], 'https://obsidian.md');

-- Music
insert into public.recommendations (type, title, author_creator, summary, review_md, rating, tags, url) values
('music', 'Lofi Hip Hop Radio', 'Various Artists', 'Perfect background music for coding sessions.', 'The perfect level of ambient noise without being distracting. My go-to for deep work.', 5, array['lofi', 'focus', 'instrumental'], 'https://www.youtube.com/watch?v=jfKfPfyJRdk'),

('music', 'Discovery', 'Daft Punk', 'Electronic masterpiece that never gets old.', 'When I need energy while coding. Every track is perfectly crafted.', 5, array['electronic', 'classic', 'energetic'], null);

-- Podcasts
insert into public.recommendations (type, title, author_creator, summary, review_md, rating, tags, url) values
('podcast', 'Syntax', 'Wes Bos & Scott Tolinski', 'A tasty treats podcast for web developers.', 'Best web dev podcast. Perfect mix of technical content and entertainment.', 5, array['web-dev', 'javascript', 'learning'], 'https://syntax.fm'),

('podcast', 'Lex Fridman Podcast', 'Lex Fridman', 'Deep conversations about AI, science, and philosophy.', 'Long-form conversations that make you think. Great for long walks or commutes.', 4, arra
y['AI', 'science', 'philosophy'], 'https://lexfridman.com/podcast');
