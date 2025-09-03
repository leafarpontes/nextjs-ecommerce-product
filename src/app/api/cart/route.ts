import { NextRequest, NextResponse } from 'next/server';
import { getCart, getCartTotal, clearCart, removeFromCart } from '@/lib/cart';

export async function GET() {
  return NextResponse.json({
    items: getCart(),
    total: getCartTotal()
  });
}

export async function DELETE(request: NextRequest) {
  const url = new URL(request.url);
  const productId = url.searchParams.get('productId');
  
  if (productId) {
    removeFromCart(productId);
    return NextResponse.json({ message: 'Product removed from cart' });
  } else {
    clearCart();
    return NextResponse.json({ message: 'Cart cleared' });
  }
}