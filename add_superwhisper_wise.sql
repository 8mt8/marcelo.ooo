-- Add SuperWhisper and Wise recommendations

INSERT INTO public.recommendations (owner_id, type, title, author_creator, summary, review_md, rating, tags, date_consumed, url) VALUES

-- SuperWhisper App
('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'app', 'SuperWhisper', 'SuperWhisper Team', 'Voice-to-text app that lets you talk to your computer from anywhere.', 'Game-changer for productivity. I can dictate anywhere on my Mac - emails, documents, code comments. The accuracy is incredible and it works system-wide. Perfect for when you want to brainstorm or write without touching the keyboard.', 5, ARRAY['productivity', 'voice', 'dictation', 'mac', 'accessibility'], null, 'https://superwhisper.com'),

-- Wise (formerly TransferWise)
('5777189d-d5d5-4dc8-a90f-8e3ca95fa082', 'app', 'Wise', 'Wise (formerly TransferWise)', 'International money transfers with fast processing and low commissions.', 'The best way to send money internationally. Lightning fast transfers, transparent fees, and real exchange rates without the markup that banks charge. I use it for all international payments - way better than traditional wire transfers.', 5, ARRAY['fintech', 'money-transfer', 'international', 'banking', 'low-fees'], null, 'https://wise.com');