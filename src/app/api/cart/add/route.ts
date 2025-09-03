import { NextRequest, NextResponse } from 'next/server';
import { addToCart, getCart } from '@/lib/cart';

export async function POST(request: NextRequest) {
  const { productId, quantity = 1 } = await request.json();
  
  const productResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/products/${productId}`);
  
  if (!productResponse.ok) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  
  const product = await productResponse.json();
  
  addToCart({ product, quantity });
  
  return NextResponse.json({ message: 'Product added to cart', cart: getCart() });
}