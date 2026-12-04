drop policy if exists "Case files readable" on storage.objects;
create policy "Published case files readable" on storage.objects for select to anon, authenticated
using (
  bucket_id = 'case-studies' and exists (
    select 1 from public.case_studies c
    where c.published and (c.image_url = 'storage:' || storage.objects.name or c.pdf_url = 'storage:' || storage.objects.name)
  )
);
create policy "Admins read case files" on storage.objects for select to authenticated
using (bucket_id = 'case-studies' and public.has_role(auth.uid(), 'admin'));