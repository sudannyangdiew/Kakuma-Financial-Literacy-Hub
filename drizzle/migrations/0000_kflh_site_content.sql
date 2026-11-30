create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create or replace function public.assign_first_admin()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created_assign_admin
after insert on auth.users for each row execute function public.assign_first_admin();

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at = now(); return new; end; $$;

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  org_name text not null default 'Kakuma Financial Literacy Hub',
  tagline text not null default 'Learn. Grow. Empower. Build our future.',
  hero_title text not null default '',
  hero_subtitle text not null default '',
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  mpesa_number text not null default '',
  mpesa_name text not null default '',
  donation_goal numeric not null default 50000,
  donation_raised numeric not null default 0,
  whatsapp_url text not null default '',
  facebook_url text not null default '',
  instagram_url text not null default '',
  x_url text not null default '',
  linkedin_url text not null default '',
  telegram_url text not null default '',
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "Anyone can view settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins update settings" on public.site_settings for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create trigger site_settings_touch before update on public.site_settings for each row execute function public.touch_updated_at();

create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  image_url text not null default '',
  published_at date not null default current_date,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.news_posts to anon, authenticated;
grant insert, update, delete on public.news_posts to authenticated;
grant all on public.news_posts to service_role;
alter table public.news_posts enable row level security;
create policy "Public reads published news" on public.news_posts for select to anon, authenticated using (is_published or public.has_role(auth.uid(), 'admin'));
create policy "Admins insert news" on public.news_posts for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins update news" on public.news_posts for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins delete news" on public.news_posts for delete to authenticated using (public.has_role(auth.uid(), 'admin'));
create trigger news_touch before update on public.news_posts for each row execute function public.touch_updated_at();

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.gallery_items to anon, authenticated;
grant insert, update, delete on public.gallery_items to authenticated;
grant all on public.gallery_items to service_role;
alter table public.gallery_items enable row level security;
create policy "Public reads gallery" on public.gallery_items for select to anon, authenticated using (true);
create policy "Admins insert gallery" on public.gallery_items for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins update gallery" on public.gallery_items for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins delete gallery" on public.gallery_items for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  quote text not null,
  photo_url text not null default '',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.testimonials to anon, authenticated;
grant insert, update, delete on public.testimonials to authenticated;
grant all on public.testimonials to service_role;
alter table public.testimonials enable row level security;
create policy "Public reads published testimonials" on public.testimonials for select to anon, authenticated using (is_published or public.has_role(auth.uid(), 'admin'));
create policy "Admins insert testimonials" on public.testimonials for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins update testimonials" on public.testimonials for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins delete testimonials" on public.testimonials for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact' check (kind in ('contact', 'pledge')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null default '' check (char_length(email) <= 255),
  phone text not null default '' check (char_length(phone) <= 40),
  amount numeric check (amount is null or (amount > 0 and amount < 100000000)),
  message text not null default '' check (char_length(message) <= 3000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
grant insert on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;
grant all on public.messages to service_role;
alter table public.messages enable row level security;
create policy "Anyone can send a message" on public.messages for insert to anon, authenticated with check (is_read = false);
create policy "Admins read messages" on public.messages for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins update messages" on public.messages for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins delete messages" on public.messages for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create policy "Admins read site images" on storage.objects for select to authenticated using (bucket_id = 'site-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins upload site images" on storage.objects for insert to authenticated with check (bucket_id = 'site-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins update site images" on storage.objects for update to authenticated using (bucket_id = 'site-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins delete site images" on storage.objects for delete to authenticated using (bucket_id = 'site-images' and public.has_role(auth.uid(), 'admin'));

insert into public.site_settings (id, hero_title, hero_subtitle, phone, email, address, mpesa_number, mpesa_name, donation_goal, donation_raised)
values (1,
  'Financial skills that turn resilience into self-reliance.',
  'A community-driven hub in Kakuma Refugee Camp equipping youth, women and entrepreneurs to budget, save, invest and build sustainable businesses.',
  '0798154450', '', 'Kakuma 3, Zone 3, Block 8, Kakuma Refugee Camp, Turkana County, Kenya',
  '0798154450', 'Sudan Nyang Diew', 50000, 0);

insert into public.news_posts (title, excerpt, body, image_url, published_at) values
('Cohort graduates celebrate with certificates',
 'Our latest cohort completed the full financial literacy programme and received certificates at a ceremony in Kakuma.',
 E'Family, friends and community leaders gathered in Kakuma to celebrate our newest graduates. Over the programme, participants learned how to build a personal budget, track income and expenses, save consistently and plan a small business.\n\nEach graduate left with a certificate and a personal savings plan. Many are already running small businesses or have joined savings groups in their blocks.\n\nCongratulations to every graduate — you are building our future.',
 '/__l5e/assets-v1/4cbebc55-f879-4393-a4ec-3130ad1913b2/graduation.jpg', current_date - 6),
('Women''s savings groups grow across Kakuma 3',
 'New savings circles are helping mothers and young women save together and plan for school fees and small businesses.',
 E'Saving is easier together. Following our training sessions, women in Kakuma 3 have formed savings circles that meet weekly to contribute, record and review their savings.\n\nMembers say keeping a record book and a shared goal has helped them stay disciplined, and several are planning to use their savings to start small trading businesses.',
 '/__l5e/assets-v1/eb5c58ad-31e7-4e49-b156-a5c9753db22a/savings-group.jpg', current_date - 20),
('Community outreach: "Save Before You Spend"',
 'Our open-air outreach session brought refugee and host community members together to learn simple saving habits.',
 E'Under a tent in the heat of the day, more than a hundred community members joined our "Save Before You Spend" outreach session. Facilitators shared three simple steps: set a goal, save regularly — even small amounts — and build a better future for your family.\n\nOutreach sessions are free and open to everyone. Contact us to bring one to your zone or block.',
 '/__l5e/assets-v1/223cedf4-3b00-4ac5-9b4d-0924fcce968d/outreach.jpg', current_date - 35);

insert into public.gallery_items (title, caption, image_url, sort_order) values
('Financial literacy class', 'Sudan Nyang facilitating a budgeting lesson for a new cohort.', '/__l5e/assets-v1/7f36485a-7dc1-415e-a3a5-20dc81108e1f/hero-class.jpg', 1),
('Cohort graduation', 'Graduates proudly holding their certificates.', '/__l5e/assets-v1/4cbebc55-f879-4393-a4ec-3130ad1913b2/graduation.jpg', 2),
('Women''s savings group', 'A savings circle meeting under the acacia tree.', '/__l5e/assets-v1/eb5c58ad-31e7-4e49-b156-a5c9753db22a/savings-group.jpg', 3),
('Household budgeting', 'Youth working through a household budget together.', '/__l5e/assets-v1/178fb6e8-11c9-4dbf-be74-29616467c6fb/youth-budgeting.jpg', 4),
('Small business owner', 'A graduate tracking sales at her kiosk in the market.', '/__l5e/assets-v1/6e99cd3f-9e0b-4bf0-b2d8-0fab9126517b/market-entrepreneur.jpg', 5),
('Mentorship', 'One-on-one coaching on a tailoring business plan.', '/__l5e/assets-v1/72768087-912e-4cfb-9fe5-e094d614ac25/mentorship.jpg', 6),
('Community outreach', '"Save Before You Spend" open session.', '/__l5e/assets-v1/223cedf4-3b00-4ac5-9b4d-0924fcce968d/outreach.jpg', 7),
('Reading club', 'Growing a culture of reading and continuous learning.', '/__l5e/assets-v1/ec1fb204-b1de-4884-a5c7-6bf466fe1be3/reading-club.jpg', 8);

insert into public.testimonials (name, role, quote, sort_order) values
('Nyakuoth G.', 'Graduate, Kakuma 3', 'Before the training I never knew where my money went. Now I write every shilling in my book and I have saved enough to restock my shop twice.', 1),
('Abdirahman H.', 'Youth entrepreneur', 'The business planning sessions helped me start selling phone airtime. I separate business money from home money now — that changed everything.', 2),
('Mary A.', 'Savings group chairperson', 'Our women''s group saves every week. We learned how to keep records and how to lend safely to each other. We feel strong together.', 3),
('Deng M.', 'Student', 'I joined the reading club and borrowed my first finance book. I now teach my younger brothers how to budget their pocket money.', 4);