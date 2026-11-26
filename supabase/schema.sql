-- Chạy 1 lần trong Supabase Dashboard > SQL Editor.

create table if not exists official_page (
  id         bigint generated always as identity primary key,
  page_key   text not null unique,          -- username/ID page, chữ thường (xem page-key.js)
  name       text,
  url        text,
  created_at timestamptz not null default now()
);

-- Ai là admin: thêm user_id (Authentication > Users) vào bảng này.
create table if not exists admins (
  user_id uuid primary key references auth.users on delete cascade
);

alter table official_page enable row level security;
alter table admins enable row level security;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function is_admin() from public, anon;
grant execute on function is_admin() to authenticated;

-- Chỉ admin được xem / thêm / xoá. Người dùng thường không đọc được bảng.
drop policy if exists admin_all on official_page;
create policy admin_all on official_page for all to authenticated
  using (is_admin()) with check (is_admin());

drop policy if exists admin_self on admins;
create policy admin_self on admins for select to authenticated using (user_id = auth.uid());

-- Public chỉ hỏi được "key này có phải page chính thức không", không liệt kê được cả danh sách.
create or replace function check_official_page(p_key text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from official_page where page_key = lower(p_key));
$$;

revoke all on function check_official_page(text) from public;
grant execute on function check_official_page(text) to anon, authenticated;
