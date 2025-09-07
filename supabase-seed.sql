-- Seed dummy products covering common barcode formats
-- Run this in Supabase SQL editor after creating tables from supabase-schema.sql

insert into public.products (barcode, name, price, stock) values
  -- EAN-13
  ('4006381333931', 'Classic Notebook A5', 9.99, 120),
  ('5901234123457', 'Stainless Water Bottle 750ml', 19.50, 80),
  ('5012345678900', 'Wireless Mouse Pro', 24.99, 65),
  -- EAN-8
  ('73513537', 'AA Batteries (4-Pack)', 4.49, 200),
  ('12345670', 'USB-C Cable 1m', 6.99, 150),
  -- UPC-A (12 digits)
  ('036000291452', 'Organic Oatmeal 500g', 5.29, 100),
  ('012345678905', 'Dark Chocolate 70% 100g', 2.99, 140),
  ('071662081045', 'Crayons 24 Colors', 3.49, 90),
  -- UPC-E (8 digits, compressed UPC-A)
  ('04252614', 'Hand Sanitizer 250ml', 3.99, 110),
  ('06543210', 'Travel Toothbrush', 1.79, 75)
on conflict (barcode) do nothing;


