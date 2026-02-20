-- Add INR currency support + product cost price.
-- Note: existing numeric money columns remain as-is (rupees), we just add metadata + cost.

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS cost_price decimal(10, 2) NOT NULL DEFAULT 0.00,
  ADD COLUMN IF NOT EXISTS currency_code text NOT NULL DEFAULT 'INR';

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS currency_code text NOT NULL DEFAULT 'INR';

ALTER TABLE order_items
  ADD COLUMN IF NOT EXISTS currency_code text NOT NULL DEFAULT 'INR';

