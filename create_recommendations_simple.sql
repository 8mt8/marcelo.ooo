-- Create recommendations table (simple version without complex triggers)
CREATE TABLE public.recommendations (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    type text NOT NULL CHECK (type IN ('book', 'movie', 'app', 'music', 'podcast', 'article')),
    title text NOT NULL,
    author_creator text,
    summary text,
    review_md text,
    rating int CHECK (rating >= 1 AND rating <= 5),
    url text,
    image_url text,
    tags text[] DEFAULT '{}',
    date_consumed date,
    is_featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX recommendations_type_idx ON public.recommendations (type);
CREATE INDEX recommendations_owner_id_idx ON public.recommendations (owner_id);
CREATE INDEX recommendations_tags_idx ON public.recommendations USING gin (tags);
CREATE INDEX recommendations_featured_idx ON public.recommendations (is_featured DESC, created_at DESC);

-- Enable RLS
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Recommendations are viewable by everyone" 
    ON public.recommendations
    FOR SELECT
    USING (true);

CREATE POLICY "Recommendations are insertable by owner" 
    ON public.recommendations
    FOR INSERT
    WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Recommendations are updatable by owner" 
    ON public.recommendations
    FOR UPDATE
    USING (auth.uid() = owner_id);

CREATE POLICY "Recommendations are deletable by owner" 
    ON public.recommendations
    FOR DELETE
    USING (auth.uid() = owner_id);

-- Insert sample data with your actual user ID
INSERT INTO public.recommendations (owner_id, type, title, author_creator, summary, review_md, rating, tags, date_consumed, url) VALUES
('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'The Dip', 'Seth Godin', 'A short, powerful book about knowing when to quit and when to stick.', 'Short and profound. The concept of strategic quitting changed how I think about projects and commitments. Sometimes quitting is the smartest move to free up resources for what really matters.', 5, ARRAY['strategy', 'decision-making', 'career', 'short-read'], '2023-09-01', null),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'The Almanack of Naval Ravikant', 'Eric Jorgenson', 'A collection of Naval''s wisdom on wealth and happiness.', 'Naval''s ideas on leverage are game-changing. Code as leverage, media as leverage, capital as leverage - understanding these multipliers is essential for anyone building in the modern world. The section on specific knowledge is gold.', 5, ARRAY['philosophy', 'wealth', 'leverage', 'wisdom'], '2024-02-01', 'https://www.navalmanack.com/'),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 'Essential reading for any developer. Timeless advice on becoming a better programmer.', 'This book fundamentally changed how I approach software development. The concepts of DRY, orthogonality, and being a catalyst for change have stuck with me.', 5, ARRAY['programming', 'career', 'classic'], '2023-06-01', 'https://pragprog.com/titles/tpp20/'),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'app', 'Raycast', 'Raycast Inc.', 'Supercharged productivity tool for Mac. Like Spotlight on steroids.', 'Game changer for productivity. The extensions ecosystem is incredible. I use it 100+ times a day.', 5, ARRAY['productivity', 'mac', 'developer-tools'], null, 'https://raycast.com'),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'podcast', 'Lex Fridman Podcast', 'Lex Fridman', 'Deep conversations about AI, science, and philosophy.', 'Long-form conversations that make you think. Great for long walks or commutes.', 4, ARRAY['AI', 'science', 'philosophy'], null, 'https://lexfridman.com/podcast');