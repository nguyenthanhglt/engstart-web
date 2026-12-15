-- Chạy toàn bộ lệnh này trong Supabase -> SQL Editor -> New Query -> Run
create table if not exists public.engstart_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  user_email text,
  payload jsonb not null,
  updated_at timestamptz default now()
);

-- Bật bảo mật theo từng tài khoản Gmail (Row Level Security)
alter table public.engstart_progress enable row level security;

create policy "Users can view own progress"
  on public.engstart_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.engstart_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.engstart_progress for update
  using (auth.uid() = user_id);

-- Bảng xếp hạng trực tuyến cho Game Đua tốc độ 60s
create table if not exists public.engstart_leaderboard (
  id uuid default gen_random_uuid() primary key,
  player_name text not null,
  lang text not null check (lang in ('en', 'zh')),
  score integer not null check (score >= 0 and score <= 500),
  max_combo integer not null default 0,
  created_at timestamptz default now()
);

alter table public.engstart_leaderboard enable row level security;

create policy "Anyone can view leaderboard"
  on public.engstart_leaderboard for select
  using (true);

create policy "Authenticated users can submit score"
  on public.engstart_leaderboard for insert
  with check (
    auth.uid() is not null
    and score >= 0 and score <= 500
    and char_length(trim(player_name)) >= 1
    and char_length(player_name) <= 30
  );
