create table applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  full_name text not null,
  email text not null,
  domain text not null,
  portfolio_url text,
  message text
);

alter table applications enable row level security;