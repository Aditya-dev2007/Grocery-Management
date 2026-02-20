/*
  # Grocery Management System Database Schema

  ## Overview
  Creates a complete database schema for a grocery management system with support for
  categories, products, orders, and inventory tracking.

  ## New Tables
  
  ### 1. categories
  - `category_id` (uuid, primary key) - Unique identifier for each category
  - `category_name` (text, unique, not null) - Name of the category
  - `description` (text) - Optional description of the category
  - `created_at` (timestamptz) - Timestamp when category was created
  - `updated_at` (timestamptz) - Timestamp when category was last updated

  ### 2. products
  - `product_id` (uuid, primary key) - Unique identifier for each product
  - `product_name` (text, not null) - Name of the product
  - `category_id` (uuid, foreign key) - References categories table
  - `price` (decimal, not null) - Price of the product
  - `quantity` (integer, not null) - Current stock quantity
  - `image_url` (text) - URL/path to product image
  - `description` (text) - Product description
  - `created_at` (timestamptz) - Timestamp when product was created
  - `updated_at` (timestamptz) - Timestamp when product was last updated

  ### 3. orders
  - `order_id` (uuid, primary key) - Unique identifier for each order
  - `customer_name` (text, not null) - Name of the customer
  - `customer_email` (text) - Customer email
  - `customer_phone` (text) - Customer phone number
  - `total_amount` (decimal, not null) - Total order amount
  - `status` (text, not null) - Order status (pending, processing, completed, cancelled)
  - `order_date` (timestamptz) - Timestamp when order was placed
  - `created_by` (uuid) - User who created the order
  - `created_at` (timestamptz) - Timestamp when order was created
  - `updated_at` (timestamptz) - Timestamp when order was last updated

  ### 4. order_items
  - `id` (uuid, primary key) - Unique identifier for each order item
  - `order_id` (uuid, foreign key) - References orders table
  - `product_id` (uuid, foreign key) - References products table
  - `quantity` (integer, not null) - Quantity of product in order
  - `price` (decimal, not null) - Price per unit at time of order
  - `subtotal` (decimal, not null) - Total price for this item (quantity * price)
  - `created_at` (timestamptz) - Timestamp when item was added

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Authenticated users can read all data
  - Authenticated users can insert, update, and delete data
  - All tables are protected by default with RLS enabled

  ## Notes
  - Uses UUID for all primary keys for better security and scalability
  - Includes timestamps for audit trail
  - Foreign key constraints ensure data integrity
  - Decimal type used for monetary values for precision
  - Status field in orders allows for order workflow management
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  category_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_name text UNIQUE NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  product_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name text NOT NULL,
  category_id uuid REFERENCES categories(category_id) ON DELETE SET NULL,
  price decimal(10, 2) NOT NULL DEFAULT 0.00,
  quantity integer NOT NULL DEFAULT 0,
  image_url text DEFAULT '',
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  order_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text DEFAULT '',
  customer_phone text DEFAULT '',
  total_amount decimal(10, 2) NOT NULL DEFAULT 0.00,
  status text NOT NULL DEFAULT 'pending',
  order_date timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(order_id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(product_id) ON DELETE CASCADE NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  price decimal(10, 2) NOT NULL DEFAULT 0.00,
  subtotal decimal(10, 2) NOT NULL DEFAULT 0.00,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(order_date);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories
CREATE POLICY "Authenticated users can view categories"
  ON categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete categories"
  ON categories FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for products
CREATE POLICY "Authenticated users can view products"
  ON products FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for orders
CREATE POLICY "Authenticated users can view orders"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete orders"
  ON orders FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for order_items
CREATE POLICY "Authenticated users can view order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update order items"
  ON order_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete order items"
  ON order_items FOR DELETE
  TO authenticated
  USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to auto-update updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();