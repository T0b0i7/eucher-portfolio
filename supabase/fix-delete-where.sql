-- ============================================================================
-- FIX : "DELETE requires a WHERE clause"
-- Contexte : Supabase/Postgres bloque les DELETE sans clause WHERE (safeupdate).
-- Le trigger legacy sync_portfolio_tables() faisait des `delete from ...;` nus,
-- ce qui faisait échouer l'upsert de public.portfolio depuis le back-office
-- ("Synchronisation impossible — réessaie").
-- Ce script redéfinit la fonction avec `where true` sur chaque DELETE.
-- Idempotent : peut être réexécuté sans erreur (SQL Editor → Run).
-- ============================================================================

begin;

create or replace function public.sync_portfolio_tables() returns trigger
language plpgsql security definer set search_path = public as $$
declare d jsonb := coalesce(new.data, '{}'::jsonb);
begin
  insert into public.profile (id,nom,titre,slogan,bio,email,phone,city,linkedin,github,languages,interests,hook_client,about_client,proof,hook_client_en,about_client_en,updated_at)
  values (1,
    d->'profile'->>'nom', d->'profile'->>'titre', d->'profile'->>'slogan', d->'profile'->>'bio',
    d->'profile'->>'email', d->'profile'->>'tel', d->'profile'->>'ville', d->'profile'->>'linkedin', d->'profile'->>'github',
    d->'profile'->>'langues', d->'profile'->>'interets', d->'profile'->>'hook_c', d->'profile'->>'about_c', d->'profile'->>'proof',
    d->'profile'->>'en_hook_c', d->'profile'->>'en_about_c', now())
  on conflict (id) do update set
    nom=excluded.nom, titre=excluded.titre, slogan=excluded.slogan, bio=excluded.bio,
    email=excluded.email, phone=excluded.phone, city=excluded.city, linkedin=excluded.linkedin, github=excluded.github,
    languages=excluded.languages, interests=excluded.interests, hook_client=excluded.hook_client,
    about_client=excluded.about_client, proof=excluded.proof, hook_client_en=excluded.hook_client_en,
    about_client_en=excluded.about_client_en, updated_at=now();

  insert into public.settings (id,site_title,ticker,online,maintenance,accent,whatsapp,donate_link)
  values (1, d->'set'->>'titre', d->'set'->>'ticker',
    coalesce((d->'set'->>'online')::boolean,true),
    coalesce((d->'set'->>'maint')::boolean,false),
    coalesce(d->'set'->>'accent','#e60012'),
    d->'set'->>'wa', d->'set'->>'dlink')
  on conflict (id) do update set site_title=excluded.site_title, ticker=excluded.ticker,
    online=excluded.online, maintenance=excluded.maintenance, accent=excluded.accent,
    whatsapp=excluded.whatsapp, donate_link=excluded.donate_link, updated_at=now();

  update public.settings set site_description=d->'set'->>'desc', domain=d->'set'->>'domain',
    sound=coalesce((d->'set'->>'sound')::boolean,true),
    available_badge=coalesce((d->'set'->>'avail')::boolean,false),
    hide_journey=coalesce((d->'set'->>'no_journey')::boolean,false),
    show_services=coalesce((d->'set'->>'sh_svc')::boolean,true),
    show_blog=coalesce((d->'set'->>'sh_blog')::boolean,true),
    show_shop=coalesce((d->'set'->>'sh_shop')::boolean,true),
    show_bot=coalesce((d->'set'->>'sh_bot')::boolean,true),
    show_orbit=coalesce((d->'set'->>'sh_orbit')::boolean,true),
    show_palette=coalesce((d->'set'->>'sh_pal')::boolean,true),
    momo=d->'set'->>'momo', donate_amounts=d->'set'->>'damounts'
  where id=1;

  delete from public.projects where true;
  insert into public.projects (id,name,description,description_en,category,status,tech,url,donate,donate_link,cover,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'n', x->>'d', x->'en'->>'d',
         x->>'cat', x->>'st', x->>'t', x->>'u', coalesce(x->>'don','Non')='Oui', x->>'dl', x->>'cover',
         row_number() over ()
  from jsonb_array_elements(coalesce(d->'projects','[]'::jsonb)) x;

  delete from public.skills where true;
  insert into public.skills (id,name,category,level,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'n', x->>'cat',
         coalesce((x->>'lv')::int,80), row_number() over ()
  from jsonb_array_elements(coalesce(d->'skills','[]'::jsonb)) x;

  delete from public.experiences where true;
  insert into public.experiences (id,title,org,place,period,period_en,details,details_en,keywords,kpis,kpis_en,logo,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'t', x->>'o', x->>'l', x->>'p',
         x->'en'->>'p', x->>'d', x->'en'->>'d', x->>'s', x->>'k', x->'en'->>'k', x->>'logo',
         row_number() over ()
  from jsonb_array_elements(coalesce(d->'exp','[]'::jsonb)) x;

  delete from public.education where true;
  insert into public.education (id,title,org,place,period,details,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'t', x->>'o', x->>'l', x->>'p',
         x->>'d', row_number() over ()
  from jsonb_array_elements(coalesce(d->'edu','[]'::jsonb)) x;

  delete from public.posts where true;
  insert into public.posts (id,title,category,tags,excerpt,body,status,published_on,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'t', x->>'cat', x->>'tags',
         x->>'ex', x->>'body', x->>'st', nullif(x->>'d','')::date, row_number() over ()
  from jsonb_array_elements(coalesce(d->'posts','[]'::jsonb)) x;

  delete from public.products where true;
  insert into public.products (id,name,type,short,long,includes,price,currency,link,license,status,image,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'n', x->>'type', x->>'d',
         x->>'long', x->>'inc', nullif(x->>'price','')::numeric, coalesce(x->>'cur','FCFA'),
         x->>'link', x->>'lic', x->>'st', x->>'img', row_number() over ()
  from jsonb_array_elements(coalesce(d->'shop','[]'::jsonb)) x;

  delete from public.services where true;
  insert into public.services (id,title,description,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'t', x->>'d', row_number() over ()
  from jsonb_array_elements(coalesce(d->'services','[]'::jsonb)) x;

  delete from public.steps where true;
  insert into public.steps (id,title,description,position)
  select coalesce((x->>'id')::int, row_number() over ()::int), x->>'t', x->>'d', row_number() over ()
  from jsonb_array_elements(coalesce(d->'steps','[]'::jsonb)) x;

  delete from public.activity where true;
  insert into public.activity (at,title,detail,icon,color)
  select to_timestamp((x->>'t')::bigint / 1000.0), x->>'a', x->>'b', x->>'i', x->>'c'
  from jsonb_array_elements(coalesce(d->'act','[]'::jsonb)) x;

  return new;
end;
$$;

commit;

-- Vérification (doit renvoyer la définition sans erreur) :
-- select pg_get_functiondef('public.sync_portfolio_tables()'::regprocedure);
