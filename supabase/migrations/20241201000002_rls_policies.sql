-- RLS Policies for timeline_entries
create policy "Timeline entries are viewable by everyone (read-only published)" 
    on public.timeline_entries
    for select
    using (true);

create policy "Timeline entries are insertable by owner" 
    on public.timeline_entries
    for insert
    with check (auth.uid() = owner_id);

create policy "Timeline entries are updatable by owner" 
    on public.timeline_entries
    for update
    using (auth.uid() = owner_id);

create policy "Timeline entries are deletable by owner" 
    on public.timeline_entries
    for delete
    using (auth.uid() = owner_id);

-- RLS Policies for timeline_media
create policy "Timeline media are viewable by everyone" 
    on public.timeline_media
    for select
    using (
        exists (
            select 1 from public.timeline_entries te
            where te.id = timeline_media.entry_id
        )
    );

create policy "Timeline media are insertable by entry owner" 
    on public.timeline_media
    for insert
    with check (
        exists (
            select 1 from public.timeline_entries te
            where te.id = timeline_media.entry_id 
            and te.owner_id = auth.uid()
        )
    );

create policy "Timeline media are updatable by entry owner" 
    on public.timeline_media
    for update
    using (
        exists (
            select 1 from public.timeline_entries te
            where te.id = timeline_media.entry_id 
            and te.owner_id = auth.uid()
        )
    );

create policy "Timeline media are deletable by entry owner" 
    on public.timeline_media
    for delete
    using (
        exists (
            select 1 from public.timeline_entries te
            where te.id = timeline_media.entry_id 
            and te.owner_id = auth.uid()
        )
    );