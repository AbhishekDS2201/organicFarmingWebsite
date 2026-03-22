# Organic Farmer Marketplace 🌿

A modern, SEO-friendly platform for organic farming in India. Farmers can list products and customers can browse, search, and contact sellers directly via Call or WhatsApp.

## ✨ Features

### For Farmers
- Simple signup/login with role selection
- Add products with name, price, category, location, description, images
- Dashboard to manage listings
- Lead tracking (who contacted you)

### For Customers
- Browse products by category and location
- Search functionality
- Direct contact via Call or WhatsApp (no checkout needed!)
- Blog section with organic farming tips
- SEO-optimized pages for local searches

### SEO Features
- Auto-generated location pages: `/location/nashik`
- SEO-optimized product pages
- Blog with categories and tags
- Open Graph meta tags
- Mobile-first design

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (App Router)
- **Styling**: Vanilla CSS with custom design system
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx              # Homepage
│   │   ├── products/             # Product pages
│   │   ├── blog/                 # Blog section
│   │   ├── location/             # Location-based SEO pages
│   │   ├── dashboard/            # Farmer dashboard
│   │   ├── login/                # Auth pages
│   │   └── api/                  # API routes
│   ├── components/               # Reusable components
│   ├── lib/                      # Utilities & data
│   └── types/                    # TypeScript types
├── supabase_setup.sql            # Database schema
└── README.md
```

## 🛠️ Setup Instructions

### 1. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase_setup.sql`
3. This creates:
   - `profiles` - User/farmer profiles
   - `products` - Product listings
   - `categories` - Product categories
   - `blog_posts` - Blog articles
   - `leads` - Contact tracking
   - Row Level Security (RLS) policies

### 2. Environment Variables

Create `.env.local` in root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Get these from: **Supabase Dashboard → Settings → API**

### 3. Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### 4. Open the App

Visit [http://localhost:3000](http://localhost:3000)

## 📱 Key Pages

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Browse products, categories, blog |
| Products | `/products` | All products |
| Product Detail | `/products/[id]` | Single product with contact |
| Blog | `/blog` | Farming tips & guides |
| Blog Post | `/blog/[slug]` | Individual article |
| Location | `/location/[city]` | SEO pages for cities |
| Dashboard | `/dashboard` | Farmer's product management |
| Add Product | `/dashboard/add` | List new product |
| Login | `/login` | User authentication |

## 🗄️ Database Tables

### profiles
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | User ID |
| phone | TEXT | Contact number |
| role | TEXT | 'farmer', 'admin', 'customer' |
| full_name | TEXT | Display name |
| location | TEXT | City, State |
| farming_type | TEXT | Type of farming |
| is_approved | BOOLEAN | Admin approval status |

### products
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Product ID |
| farmer_id | UUID | Seller reference |
| name | TEXT | Product name |
| category | TEXT | Category |
| price | NUMERIC | Price in ₹ |
| unit | TEXT | kg, liter, piece, etc. |
| in_stock | BOOLEAN | Availability |
| image_url | TEXT | Product image |

### blog_posts
| Column | Type | Description |
|--------|------|-------------|
| slug | TEXT | URL-friendly title |
| title | TEXT | Article title |
| excerpt | TEXT | Short description |
| content | TEXT | Full article |
| author | TEXT | Author name |
| category | TEXT | Blog category |
| tags | TEXT[] | Search tags |

## 🎨 Design System

### Colors
```css
--primary-green: #2d5a27
--secondary-green: #4a7c44
--accent-gold: #c5a059
--earth-brown: #3e2723
--parchment: #f9f7f2
```

### Typography
- **Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)

## 🔜 Roadmap

- [ ] Add product image upload to Supabase Storage
- [ ] SMS OTP authentication
- [ ] Credit system for farmers
- [ ] Featured/paid product listings
- [ ] Admin dashboard
- [ ] Mobile app (React Native)

## 📄 License

MIT License - Built with ❤️ for Indian Farmers

---

**Note**: This is a demo/MVP project. For production use, add:
- Proper image upload
- Email verification
- Admin approval workflow
- Rate limiting
- Analytics tracking
