-- KIRO Creative Agency — Phase 2 schema (free tier)
create extension if not exists pgcrypto;

-- ---------- packages (catalog) ----------
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  price_egp integer not null,
  was_price_egp integer,
  places_limit integer,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

insert into public.packages (slug, name_ar, price_egp, was_price_egp, places_limit, sort_order) values
  ('gana',        'باقة الجنى',        525,  1050, 6,    1),
  ('term-start',  'انطلاقة الترم',      650,  1000, null, 2),
  ('reach',       'الانتشار والتميز',  1050,  1600, null, 3),
  ('full-brand',  'البراند المتكامل',  1750,  2650, null, 4)
on conflict (slug) do nothing;

-- ---------- teachers (accounts) ----------
create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  subject text,
  page_url text,
  referral_code text unique not null,
  points_total integer not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','blocked')),
  created_at timestamptz not null default now()
);

-- ---------- subscriptions (what they bought + history) ----------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  package_id uuid not null references public.packages(id),
  price_paid_egp integer not null,
  status text not null default 'reserved' check (status in ('reserved','active','completed','cancelled')),
  deposit_confirmed_by text,
  activated_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

-- hard stop for limited packages (باقة الجنى = 6 places), enforced in the database
create or replace function public.enforce_place_limit() returns trigger
language plpgsql as $$
declare lim integer; taken integer;
begin
  select places_limit into lim from public.packages where id = new.package_id;
  if lim is not null and new.status in ('reserved','active','completed') then
    select count(*) into taken from public.subscriptions
      where package_id = new.package_id
        and status in ('reserved','active','completed')
        and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid);
    if taken >= lim then
      raise exception 'PLACES_FULL: this package has only % places', lim;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_place_limit on public.subscriptions;
create trigger trg_place_limit before insert or update on public.subscriptions
for each row execute function public.enforce_place_limit();

-- ---------- referrals ----------
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_teacher_id uuid not null references public.teachers(id) on delete cascade,
  referred_teacher_id uuid references public.teachers(id) on delete set null,
  referral_code text not null,
  converted_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------- points ----------
create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  delta integer not null,
  reason text not null check (reason in ('referral','reward','adjustment')),
  ref_id uuid,
  created_at timestamptz not null default now()
);

create or replace function public.sync_points_total() returns trigger
language plpgsql as $$
begin
  update public.teachers t
    set points_total = coalesce((select sum(delta) from public.points_ledger where teacher_id = t.id), 0)
    where t.id = coalesce(new.teacher_id, old.teacher_id);
  return null;
end $$;

drop trigger if exists trg_points_total on public.points_ledger;
create trigger trg_points_total after insert or update or delete on public.points_ledger
for each row execute function public.sync_points_total();

create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  points_spent integer not null default 10,
  reward_type text not null default 'free_poster',
  status text not null default 'pending' check (status in ('pending','delivered','cancelled')),
  delivered_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------- reviews (moderated) ----------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.teachers(id) on delete set null,
  author_name text not null,
  stars integer not null check (stars between 1 and 5),
  body text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  moderated_by text,
  moderated_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------- cover gift window (12AM-6AM Cairo) ----------
create table if not exists public.gift_claims (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.teachers(id) on delete set null,
  claimed_at timestamptz not null default now(),
  cairo_local_time text not null,
  created_at timestamptz not null default now()
);

-- ---------- RLS ----------
alter table public.packages      enable row level security;
alter table public.teachers      enable row level security;
alter table public.subscriptions enable row level security;
alter table public.referrals     enable row level security;
alter table public.points_ledger enable row level security;
alter table public.rewards       enable row level security;
alter table public.reviews       enable row level security;
alter table public.gift_claims   enable row level security;

-- packages: anyone can read the catalog
drop policy if exists packages_read on public.packages;
create policy packages_read on public.packages for select using (is_active);

-- reviews: public sees approved only; anyone may submit, always as pending
drop policy if exists reviews_read_approved on public.reviews;
create policy reviews_read_approved on public.reviews for select using (status = 'approved');

drop policy if exists reviews_insert_pending on public.reviews;
create policy reviews_insert_pending on public.reviews for insert
with check (status = 'pending');

-- teachers: read/update own row, insert own row on signup
drop policy if exists teachers_read_own on public.teachers;
create policy teachers_read_own on public.teachers for select using (auth.uid() = user_id);

drop policy if exists teachers_insert_own on public.teachers;
create policy teachers_insert_own on public.teachers for insert with check (auth.uid() = user_id);

drop policy if exists teachers_update_own on public.teachers;
create policy teachers_update_own on public.teachers for update using (auth.uid() = user_id);

-- subscriptions / points / rewards / referrals: own rows only
drop policy if exists subs_read_own on public.subscriptions;
create policy subs_read_own on public.subscriptions for select using (
  teacher_id in (select id from public.teachers where user_id = auth.uid())
);

drop policy if exists points_read_own on public.points_ledger;
create policy points_read_own on public.points_ledger for select using (
  teacher_id in (select id from public.teachers where user_id = auth.uid())
);

drop policy if exists rewards_read_own on public.rewards;
create policy rewards_read_own on public.rewards for select using (
  teacher_id in (select id from public.teachers where user_id = auth.uid())
);

drop policy if exists referrals_read_own on public.referrals;
create policy referrals_read_own on public.referrals for select using (
  referrer_teacher_id in (select id from public.teachers where user_id = auth.uid())
);

drop policy if exists gift_read_own on public.gift_claims;
create policy gift_read_own on public.gift_claims for select using (
  teacher_id in (select id from public.teachers where user_id = auth.uid())
);
