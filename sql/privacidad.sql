-- =========================================================
-- Privacidad · 1. Registro de consentimientos
-- =========================================================
create table public.consentimientos (
  id bigint generated always as identity primary key,
  usuario_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  documento text not null check (documento in ('privacidad', 'terminos')),
  version int not null,
  aceptado_en timestamptz not null default now()
);
alter table public.consentimientos enable row level security;
create policy "cada uno ve sus consentimientos"
  on public.consentimientos for select to authenticated
  using (usuario_id = auth.uid());
create policy "cada uno registra su consentimiento"
  on public.consentimientos for insert to authenticated
  with check (usuario_id = auth.uid());


  -- 2. Derecho de acceso: todos los datos del usuario logueado
create or replace function public.mis_datos()
returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'generado_en', now(),
    'cuenta', (select json_build_object('id', u.id, 'email', u.email, 'creada', u.created_at)
               from auth.users u where u.id = auth.uid()),
    'eventos', coalesce((select json_agg(e) from eventos e where e.usuario_id = auth.uid()), '[]'::json),
    'consentimientos', coalesce((select json_agg(c) from consentimientos c where c.usuario_id = auth.uid()), '[]'::json)
  );
$$;
revoke execute on function public.mis_datos() from public, anon;
grant execute on function public.mis_datos() to authenticated;

-- 3. Derecho de supresión: el usuario borra su propia cuenta
-- (revisá que eventos.usuario_id tenga "references auth.users (id) on delete cascade")
create or replace function public.borrar_mi_cuenta()
returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'Tenés que estar logueado';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke execute on function public.borrar_mi_cuenta() from public, anon;
grant execute on function public.borrar_mi_cuenta() to authenticated;