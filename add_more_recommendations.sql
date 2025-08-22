-- Add more recommendations to the existing table

INSERT INTO public.recommendations (owner_id, type, title, author_creator, summary, review_md, rating, tags, date_consumed, url) VALUES

-- Podcasts
('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'podcast', 'My First Million', 'Sam Parr & Shaan Puri', 'Business ideas, trends, and entrepreneurship stories.', 'Love their energy and the way they break down business ideas. Great for understanding what makes companies valuable and spotting opportunities.', 5, ARRAY['business', 'entrepreneurship', 'ideas'], null, 'https://www.mfmpod.com/'),

-- Books
('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'The Happy Body', 'Aniela & Jerzy Gregorek', 'A guide to becoming the happiest, healthiest, most successful person you know.', 'Practical approach to health and happiness. The simplicity of their philosophy is refreshing - small daily improvements compound over time.', 4, ARRAY['health', 'happiness', 'lifestyle', 'fitness'], null, null),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'Why We Sleep', 'Matthew Walker', 'The science of sleep and dreams, and why sleep is crucial for health.', 'Mind-blowing research on how sleep affects everything - memory, creativity, immune system, longevity. Changed how I prioritize sleep completely.', 5, ARRAY['science', 'health', 'sleep', 'research'], null, null),

('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'book', 'Outliers', 'Malcolm Gladwell', 'The story of success - what makes high-achievers different.', 'Perfect for people who don''t usually read. Gladwell makes complex ideas accessible with great storytelling. The 10,000-hour rule and cultural advantages are fascinating concepts.', 4, ARRAY['success', 'psychology', 'accessible', 'non-readers'], null, null);