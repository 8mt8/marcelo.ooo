-- Create storage bucket for timeline assets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'timeline',
    'timeline',
    true,
    10485760, -- 10MB limit
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']
);

-- Storage policies for timeline bucket
create policy "Timeline files are publicly readable"
    on storage.objects for select
    using (bucket_id = 'timeline');

create policy "Authenticated users can insert timeline files"
    on storage.objects for insert
    with check (
        bucket_id = 'timeline' 
        and auth.role() = 'authenticated'
        and (storage.foldername(name))[1] = 'entries'
    );

create policy "Users can update their own timeline files"
    on storage.objects for update
    using (
        bucket_id = 'timeline' 
        and auth.role() = 'authenticated'
        and (storage.foldername(name))[1] = 'entries'
    );

create policy "Users can delete their own timeline files"
    on storage.objects for delete
    using (
        bucket_id = 'timeline' 
        and auth.role() = 'authenticated'
        and (storage.foldername(name))[1] = 'entries'
    );