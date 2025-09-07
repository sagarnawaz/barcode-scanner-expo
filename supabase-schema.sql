-- Products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  barcode text unique not null,
  name text not null,
  price numeric(10,2) not null,
  stock integer not null default 0,
  created_at timestamp with time zone default now()
);

-- Cart items
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  created_at timestamp with time zone default now(),
  unique(user_id, product_id)
);

-- Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  total_amount numeric(10,2) not null,
  tax_amount numeric(10,2) not null,
  status text not null check (status in ('pending','paid','cod','cancelled')),
  created_at timestamp with time zone default now()
);

-- Order items
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null
);

-- Upsert cart item function
create or replace function public.upsert_cart_item(
  p_user_id uuid,
  p_product_id uuid,
  p_quantity integer
) returns void as $$
begin
  insert into public.cart_items(user_id, product_id, quantity)
  values (p_user_id, p_product_id, p_quantity)
  on conflict (user_id, product_id)
  do update set quantity = excluded.quantity;
end;
$$ language plpgsql security definer;

-- Create order from cart function
create or replace function public.create_order_from_cart(
  p_user_id uuid,
  p_tax_rate numeric,
  p_status text
) returns uuid as $$
declare
  v_subtotal numeric(10,2);
  v_tax numeric(10,2);
  v_total numeric(10,2);
  v_order_id uuid;
begin
  select coalesce(sum(ci.quantity * p.price),0) into v_subtotal
  from public.cart_items ci
  join public.products p on p.id = ci.product_id
  where ci.user_id = p_user_id;

  v_tax := round(v_subtotal * p_tax_rate, 2);
  v_total := v_subtotal + v_tax;

  insert into public.orders(user_id, total_amount, tax_amount, status)
  values (p_user_id, v_total, v_tax, coalesce(p_status,'cod'))
  returning id into v_order_id;

  insert into public.order_items(order_id, product_id, quantity, unit_price)
  select v_order_id, ci.product_id, ci.quantity, p.price
  from public.cart_items ci
  join public.products p on p.id = ci.product_id
  where ci.user_id = p_user_id;

  delete from public.cart_items where user_id = p_user_id;

  return v_order_id;
end;
$$ language plpgsql security definer;

-- Basic RLS
alter table public.products enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Policies
do $$ begin
  -- products: read open, write authenticated only (example policy placeholders)
  if not exists (
    select 1 from pg_policies where tablename = 'products' and policyname = 'Products are readable by all'
  ) then
    create policy "Products are readable by all" on public.products for select using (true);
  end if;
  if not exists (
    select 1 from pg_policies where tablename = 'cart_items' and policyname = 'Users manage own cart'
  ) then
    create policy "Users manage own cart" on public.cart_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where tablename = 'orders' and policyname = 'Users manage own orders'
  ) then
    create policy "Users manage own orders" on public.orders for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where tablename = 'order_items' and policyname = 'Users read own order items'
  ) then
    create policy "Users read own order items" on public.order_items for select using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
  end if;
end $$;


