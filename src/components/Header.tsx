'use client';

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Info, ShoppingCart } from 'lucide-react'
import { Cart } from '@/types'
import CartSidebar from './CartSidebar'

export default function Header() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });
  const [showCart, setShowCart] = useState(false);
  const [cartAnimation, setCartAnimation] = useState(false);

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      await fetch(`/api/cart?productId=${productId}`, { method: 'DELETE' });
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const triggerCartAnimation = () => {
    setCartAnimation(true);
    setTimeout(() => setCartAnimation(false), 1000);
  };

  useEffect(() => {
    fetchCart();
    
    const handleCartUpdate = () => {
      triggerCartAnimation();
      fetchCart();
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gray-300 bg-background">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-primary font-inter hover:text-dark-purple transition-colors">
            Next Store
          </Link>
          <div className="flex items-center gap-4">
            <button
              className={`relative p-2 hover:bg-gray-100 rounded-full`}
            >
              <Info size={24} className="text-dark-purple" />
            </button>
            <button 
              onClick={() => setShowCart(true)}
              className={`relative p-2 hover:bg-gray-100 rounded-full transition-all duration-300 ${
                cartAnimation ? 'animate-bounce' : ''
              }`}
            >
              <ShoppingCart size={24} className="text-dark-purple" />
              {totalItems > 0 && (
                <span className={`absolute -top-1 -right-1 bg-crimson-red text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium ${
                  cartAnimation ? 'animate-pulse' : ''
                }`}>
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      
      <CartSidebar
        cart={cart}
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        onRemoveItem={removeFromCart}
      />
    </>
  )
}
