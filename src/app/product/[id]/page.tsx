'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { useParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [productNotFound, setProductNotFound] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          setProductNotFound(true);
          return;
        }
        throw new Error('Failed to fetch product');
      }
      
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
      setProductNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!product) return;

    try {
      await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 })
      });
      // Trigger cart animation
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  if (productNotFound) {
    notFound();
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse flex space-x-8">
          <div className="bg-gray-200 rounded-lg w-96 h-96"></div>
          <div className="flex-1 space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Product Image */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md aspect-square bg-gray-50 rounded-lg overflow-hidden">
            <Image
              src={product?.image || "/placeholder.svg"}
              alt={product?.name || "placeholder"}
              fill
              className="object-contain p-4"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product?.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold text-dark-purple">
                R$ {product?.price.toFixed(2)}
              </span>
              {product?.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  R$ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium text-gray-900 mb-3">Descrição</h2>
            <p className="text-gray-600 leading-relaxed">{product?.description}</p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <Button onClickAction={addToCart} text='Adicionar ao Carrinho' variant='primary'/>
          </div>
        </div>
      </div>
    </div>
  )
}
