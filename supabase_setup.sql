-- ============================================
-- Organic Farmer Marketplace - Supabase Setup
-- ============================================

-- 1. Create Profiles Table (for farmers/customers)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  phone TEXT,
  role TEXT DEFAULT 'farmer' CHECK (role IN ('farmer', 'admin', 'customer')),
  is_approved BOOLEAN DEFAULT false,
  credits INTEGER DEFAULT 100,
  full_name TEXT,
  location TEXT,
  farming_type TEXT,
  description TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  farmer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  unit TEXT DEFAULT 'kg',
  in_stock BOOLEAN DEFAULT true,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT,
  slug TEXT UNIQUE
);

-- 4. Create Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  author TEXT,
  author_role TEXT,
  category TEXT,
  read_time INTEGER DEFAULT 5,
  image_url TEXT,
  tags TEXT[],
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create Leads Table (for tracking customer contacts)
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  farmer_id UUID REFERENCES profiles(id),
  customer_phone TEXT,
  product_id UUID REFERENCES products(id),
  type TEXT CHECK (type IN ('call', 'whatsapp')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- Row Level Security Policies
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read all, update only their own
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Products: Anyone can read, only owners can modify
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

CREATE POLICY "Farmers can insert own products" ON products
  FOR INSERT WITH CHECK (auth.uid() = farmer_id);

CREATE POLICY "Farmers can update own products" ON products
  FOR UPDATE USING (auth.uid() = farmer_id);

CREATE POLICY "Farmers can delete own products" ON products
  FOR DELETE USING (auth.uid() = farmer_id);

-- Leads: Only farmers can view their leads
CREATE POLICY "Anyone can create leads" ON leads
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Farmers can view own leads" ON leads
  FOR SELECT USING (auth.uid() = farmer_id);

-- ============================================
-- Seed Categories
-- ============================================

INSERT INTO categories (name, icon, slug) VALUES
  ('Vegetables', '🥬', 'vegetables'),
  ('Fruits', '🍎', 'fruits'),
  ('Dairy & Eggs', '🥛', 'dairy'),
  ('Grains & Pulses', '🌾', 'grains'),
  ('Spices', '🌿', 'spices'),
  ('Organic', '🌱', 'organic'),
  ('Oils', '🫒', 'oils'),
  ('Honey', '🍯', 'honey'),
  ('Seeds', '🌻', 'seeds'),
  ('Fertilizers', '🧪', 'fertilizers')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- Seed Sample Products
-- ============================================

-- Note: farmer_id should be replaced with actual user IDs after signup
-- These are sample products for demonstration

INSERT INTO products (farmer_id, name, category, description, price, unit, in_stock, image_url) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Organic Vine Tomatoes', 'Vegetables', 
   'Farm-fresh organic tomatoes grown without pesticides. Juicy, flavorful, perfect for salads and cooking. Grown using traditional natural farming methods.',
   50, 'kg', true, 'https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=500'),
   
  ('00000000-0000-0000-0000-000000000002', 'Fresh Gir Cow Milk', 'Dairy & Eggs', 
   'Pure, unadulterated milk from Gir cows. Cows graze on open pastures with natural fodder. Rich in A2 protein. Delivered fresh within 24 hours.',
   60, 'liter', true, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500'),
   
  ('00000000-0000-0000-0000-000000000003', 'Desi Alphonso Mangoes', 'Fruits', 
   'Premium quality Alphonso mangoes. Known as the "King of Mangoes". Naturally ripened without carbide. Sweet, aromatic, fiberless.',
   120, 'kg', true, 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500'),
   
  ('00000000-0000-0000-0000-000000000004', 'Organic Turmeric Powder', 'Spices', 
   'High-curcumin organic turmeric. Dried naturally under sunlight. Ground without additives. Potent anti-inflammatory properties.',
   400, 'kg', true, 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=500'),
   
  ('00000000-0000-0000-0000-000000000005', 'Organic Pomegranates', 'Fruits', 
   'Sweet and juicy organic pomegranates. Rich in antioxidants. Perfect balance of sweet and tart. Bright red arils packed with health benefits.',
   150, 'kg', true, 'https://images.unsplash.com/photo-1541344999736-4a98982f342e?w=500'),
   
  ('00000000-0000-0000-0000-000000000006', 'Green Chili (Hari Mirch)', 'Vegetables', 
   'Farm-fresh organic green chilies. Grown without pesticides. Perfect heat level. Ideal for curries, chutneys, and pickles.',
   80, 'kg', true, 'https://images.unsplash.com/photo-1585256591030-2d855 Radial04f60?w=500'),
   
  ('00000000-0000-0000-0000-000000000007', 'Farm Fresh Eggs', 'Dairy & Eggs', 
   'Free-range eggs from native Indian breed hens. Open farm raising. No antibiotics. Deep orange yolks. Rich in omega-3.',
   180, '30 pieces', true, 'https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?w=500');

-- ============================================
-- Seed Blog Posts
-- ============================================

INSERT INTO blog_posts (title, slug, excerpt, content, author, author_role, category, read_time, image_url, tags, published) VALUES
  ('Benefits of Organic Farming in India: A Complete Guide', 'benefits-organic-farming-india',
   'Discover why organic farming is gaining momentum in India and how it benefits both farmers and consumers.',
   'India has been practicing organic farming for thousands of years...',
   'Dr. Ramesh Kumar', 'Agricultural Scientist', 'Farming Tips', 8,
   'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
   ARRAY['organic farming', 'health', 'sustainability', 'india'], true),
   
  ('How to Start Natural Farming at Home in India', 'start-natural-farming-home',
   'You don''t need acres of land to grow organic food. Learn how to start your own kitchen garden.',
   'Imagine stepping into your balcony and picking fresh vegetables...',
   'Priya Sharma', 'Urban Gardening Expert', 'Kitchen Garden', 10,
   'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
   ARRAY['kitchen garden', 'urban farming', 'beginners', 'vegetables'], true),
   
  ('Desi Cow Ghee vs Regular Ghee: What You Need to Know', 'desi-cow-ghee-benefits',
   'Understand the difference between pure desi cow ghee and commercial ghee.',
   'Ghee is an essential part of Indian cooking and Ayurveda...',
   'Vaidya Rajesh Sharma', 'Ayurvedic Practitioner', 'Dairy Products', 7,
   'https://images.unsplash.com/photo-1630006738547-1d3b810350b1?w=800',
   ARRAY['ghee', 'dairy', 'health', 'desi cow', 'ayurveda'], true),
   
  ('Best Seasonal Vegetables to Grow in India', 'seasonal-vegetables-guide',
   'Follow our comprehensive guide to know which vegetables to plant each month.',
   'Growing vegetables at the right time is crucial...',
   'Mohan Singh', 'Master Gardener', 'Farming Tips', 9,
   'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
   ARRAY['seasonal', 'vegetables', 'planting guide', 'india'], true),
   
  ('Zero Budget Natural Farming: A Practical Guide', 'zero-budget-natural-farming',
   'Learn about ZBNF, the chemical-free farming method transforming Indian agriculture.',
   'Zero Budget Natural Farming was developed by Subhash Palekar...',
   'Dr. Subhash Palekar', 'ZBNF Developer', 'Farming Methods', 12,
   'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800',
   ARRAY['ZBNF', 'natural farming', 'subhash palekar', 'chemical-free'], true),
   
  ('Importance of Soil Health', 'soil-health-management',
   'Understanding soil biology and implementing practices to improve soil health.',
   'Healthy soil is the foundation of successful farming...',
   'Dr. Vandana Shiva', 'Soil Scientist', 'Soil Science', 11,
   'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
   ARRAY['soil health', 'organic matter', 'compost', 'earthworms'], true),
   
  ('Organic Pest Control: Natural Solutions', 'organic-pest-control',
   'Say goodbye to chemical pesticides. These proven organic methods will protect your crops.',
   'Organic farming doesn''t mean accepting crop losses...',
   'Anil Verma', 'IPM Specialist', 'Pest Management', 10,
   'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800',
   ARRAY['pest control', 'neem', 'organic pesticides', 'natural solutions'], true);

-- ============================================
-- Functions and Triggers
-- ============================================

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- Useful Views
-- ============================================

-- View for products with farmer info
CREATE OR REPLACE VIEW products_with_farmers AS
SELECT 
  p.*,
  pr.full_name as farmer_name,
  pr.location as farmer_location,
  pr.phone as farmer_phone,
  pr.farming_type
FROM products p
LEFT JOIN profiles pr ON p.farmer_id = pr.id;

-- ============================================
-- Storage Bucket for Images
-- ============================================

-- Create a storage bucket for product images (run in Supabase dashboard)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('products', 'products', true);
