import { Product, Profile } from '../types';

export const DUMMY_FARMERS: Profile[] = [
  {
    id: 'farmer-1',
    phone: '919876543210',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Rajesh Kumar',
    location: 'Nashik, Maharashtra',
    farming_type: 'Natural Farming',
    description: 'Third generation farmer specializing in organic vegetables',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'farmer-2',
    phone: '919876543211',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Vijay Patel',
    location: 'Anand, Gujarat',
    farming_type: 'Organic Dairy',
    description: 'Family-run dairy farm with Gir cows',
    avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150'
  },
  {
    id: 'farmer-3',
    phone: '919876543212',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Amit Singh',
    location: 'Aligarh, Uttar Pradesh',
    farming_type: 'Organic Fruits',
    description: 'Specializing in traditional desi fruit varieties',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  },
  {
    id: 'farmer-4',
    phone: '919876543213',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Karthik Raja',
    location: 'Erode, Tamil Nadu',
    farming_type: 'Organic Spices',
    description: 'Small-scale spice farmer using traditional methods',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
  },
  {
    id: 'farmer-5',
    phone: '919876543214',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Sanjay Patil',
    location: 'Sangli, Maharashtra',
    farming_type: 'Organic Farming',
    description: 'Expert in pomegranate and grape cultivation',
    avatar_url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'
  },
  {
    id: 'farmer-6',
    phone: '919876543215',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Ganesh Hilli',
    location: 'Dharwad, Karnataka',
    farming_type: 'Natural Farming',
    description: 'Practicing natural farming for 15 years',
    avatar_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150'
  },
  {
    id: 'farmer-7',
    phone: '919876543216',
    role: 'farmer',
    is_approved: true,
    credits: 100,
    full_name: 'Harjinder Singh',
    location: 'Ludhiana, Punjab',
    farming_type: 'Organic Poultry',
    description: 'Free-range poultry farm with native breeds',
    avatar_url: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150'
  }
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    farmer_id: 'farmer-1',
    name: 'Organic Vine Tomatoes',
    category: 'Vegetables',
    description: 'Farm-fresh organic tomatoes grown without pesticides. These tomatoes are juicy, flavorful, and perfect for salads, cooking, or making fresh juice. Grown using traditional natural farming methods in the fertile soils of Nashik.',
    price: 50,
    unit: 'kg',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=500',
    created_at: '2026-03-15T10:00:00Z',
    profiles: DUMMY_FARMERS[0]
  },
  {
    id: 'prod-2',
    farmer_id: 'farmer-2',
    name: 'Fresh Gir Cow Milk',
    category: 'Dairy',
    description: 'Pure, unadulterated milk from our Gir cows. Our cows graze on open pastures and are fed natural fodder. No hormones or artificial supplements. The milk is rich in A2 protein and has a creamy texture. Delivered fresh within 24 hours of milking.',
    price: 60,
    unit: 'liter',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500',
    created_at: '2026-03-14T06:00:00Z',
    profiles: DUMMY_FARMERS[1]
  },
  {
    id: 'prod-3',
    farmer_id: 'farmer-3',
    name: 'Desi Alphonso Mangoes',
    category: 'Fruits',
    description: 'Premium quality Alphonso mangoes from Uttar Pradesh. Known as the "King of Mangoes", these organic mangoes are naturally ripened without carbide. Sweet, aromatic, and fiberless with excellent taste. Each mango is hand-picked at peak ripeness.',
    price: 120,
    unit: 'kg',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500',
    created_at: '2026-03-10T08:00:00Z',
    profiles: DUMMY_FARMERS[2]
  },
  {
    id: 'prod-4',
    farmer_id: 'farmer-4',
    name: 'Organic Turmeric Powder',
    category: 'Spices',
    description: 'High-curcumin organic turmeric powder made from organically grown turmeric rhizomes. Our turmeric is dried naturally under sunlight and ground without any additives. Known for its potent anti-inflammatory and antioxidant properties. Lab tested for purity.',
    price: 400,
    unit: 'kg',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=500',
    created_at: '2026-03-12T09:00:00Z',
    profiles: DUMMY_FARMERS[3]
  },
  {
    id: 'prod-5',
    farmer_id: 'farmer-5',
    name: 'Organic Pomegranates',
    category: 'Fruits',
    description: 'Sweet and juicy organic pomegranates from Sangli orchards. Grown using organic methods, these pomegranates are rich in antioxidants and have a perfect balance of sweet and tart flavors. Each pomegranate has bright red arils that are packed with health benefits.',
    price: 150,
    unit: 'kg',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1541344999736-4a98982f342e?w=500',
    created_at: '2026-03-08T11:00:00Z',
    profiles: DUMMY_FARMERS[4]
  },
  {
    id: 'prod-6',
    farmer_id: 'farmer-6',
    name: 'Green Chili (Hari Mirch)',
    category: 'Vegetables',
    description: 'Farm-fresh organic green chilies, grown without pesticides or chemical fertilizers. These chilies have a perfect level of heat and are incredibly flavorful. Perfect for adding spice to your curries, chutneys, and pickles. Harvested daily for maximum freshness.',
    price: 80,
    unit: 'kg',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1585256591030-2d85574f04f60?w=500',
    created_at: '2026-03-16T07:00:00Z',
    profiles: DUMMY_FARMERS[5]
  },
  {
    id: 'prod-7',
    farmer_id: 'farmer-7',
    name: 'Farm Fresh Eggs',
    category: 'Dairy',
    description: 'Free-range eggs from native Indian breed hens. Our hens are raised in open farms and fed natural grains. No antibiotics or growth hormones. The eggs have deep orange yolks and superior taste compared to factory-farmed eggs. Rich in omega-3 fatty acids.',
    price: 180,
    unit: '30 pieces',
    in_stock: true,
    image_url: 'https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?w=500',
    created_at: '2026-03-11T08:30:00Z',
    profiles: DUMMY_FARMERS[6]
  }
];

export const POPULAR_CATEGORIES = [
  { id: 'vegetables', name: 'Vegetables', icon: '🥬', count: 45 },
  { id: 'fruits', name: 'Fruits', icon: '🍎', count: 32 },
  { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛', count: 28 },
  { id: 'grains', name: 'Grains & Pulses', icon: '🌾', count: 36 },
  { id: 'spices', name: 'Spices & Condiments', icon: '🌿', count: 24 },
  { id: 'oils', name: 'Natural Oils', icon: '🫒', count: 18 },
  { id: 'honey', name: 'Honey & Bee Products', icon: '🍯', count: 12 },
  { id: 'fertilizers', name: 'Organic Fertilizers', icon: '🌱', count: 15 }
];

export const POPULAR_LOCATIONS = [
  'Nashik, Maharashtra',
  'Anand, Gujarat',
  'Erode, Tamil Nadu',
  'Sangli, Maharashtra',
  'Dharwad, Karnataka',
  'Ludhiana, Punjab',
  'Aligarh, Uttar Pradesh',
  'Pune, Maharashtra',
  'Coimbatore, Tamil Nadu',
  'Jaipur, Rajasthan'
];

export const TRUST_BADGES = [
  { icon: '🌿', title: '100% Organic', desc: 'Certified organic products' },
  { icon: '🚚', title: 'Direct from Farm', desc: 'No middlemen' },
  { icon: '✨', title: 'Fresh & Natural', desc: 'Farm-fresh delivery' },
  { icon: '💚', title: 'Safe & Healthy', desc: 'No chemicals' }
];
