'use server';

import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const price = parseFloat(formData.get('price') as string);
  const unit = formData.get('unit') as string;
  const description = formData.get('description') as string;
  const farmerId = formData.get('farmerId') as string;

  if (!name || !price || !farmerId) {
    throw new Error('Missing required fields');
  }

  const { data, error } = await supabase
    .from('products')
    .insert([
      { 
        name, 
        category, 
        price, 
        unit, 
        description, 
        farmer_id: farmerId,
        in_stock: true 
      }
    ]);

  if (error) {
    console.error('Supabase error:', error.message);
    throw new Error(error.message);
  }

  revalidatePath('/');
  revalidatePath('/dashboard');
  
  return { success: true };
}
