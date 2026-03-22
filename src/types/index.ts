export interface Profile {
  id: string;
  phone: string;
  role: 'farmer' | 'admin';
  is_approved: boolean;
  credits: number;
  full_name: string;
  location: string;
  farming_type?: string;
  description?: string;
  avatar_url?: string;
}

export interface Product {
  id: string;
  farmer_id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  in_stock: boolean;
  image_url?: string;
  created_at: string;
  profiles?: Profile;
}

export interface Lead {
  id: string;
  farmer_id: string;
  customer_phone: string;
  type: 'call' | 'whatsapp';
  timestamp: string;
}
