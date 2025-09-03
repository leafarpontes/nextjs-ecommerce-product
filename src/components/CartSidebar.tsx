import { Cart } from '@/types';
import { Trash2 } from 'lucide-react';
import Button from './ui/Button';

interface CartSidebarProps {
  cart: Cart;
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (productId: string) => void;
}

export default function CartSidebar({ cart, isOpen, onClose, onRemoveItem }: CartSidebarProps) {
  return (
    <>
      {/* Cart Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-96 bg-background shadow-xl z-40 overflow-y-auto border-l border-gray-200 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Carrinho</h2>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <span className="text-2xl text-gray-500">×</span>
        </button>
      </div>

      <div className="p-6">
        {cart.items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Seu carrinho está vazio</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cart.items.map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                  <h4 className="font-medium text-gray-900 mb-1">{item.product.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Quantidade: {item.quantity}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-dark-purple">
                      R$ {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-2 hover:bg-red-100 rounded transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 mt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-xl font-bold text-dark-purple">
                  R$ {cart.total.toFixed(2)}
                </span>
              </div>
              <Button text='Finalizar Compra' variant='primary' />
            </div>
          </>
        )}
      </div>
      </div>
    </>
  );
}