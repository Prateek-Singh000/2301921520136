import React from 'react';
import { X, BadgeDollarSign } from 'lucide-react';
import { Product } from '../App';

interface ProductModalProps {
  product: Product | null;
  category: string;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, category, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400">
          <X className="w-6 h-6" />
        </button>

        <span className="text-xs font-semibold uppercase text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
          {category}
        </span>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-4">{product.productName}</h2>
        <hr className="border-slate-100 mb-4" />

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Company</span>
            <span className="font-semibold text-slate-800 uppercase">{product.company}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Price</span>
            <span className="font-bold text-slate-900">${product.price}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Rating</span>
            <span className="font-semibold text-amber-600">⭐ {product.rating}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Status</span>
            <span className={`font-semibold text-sm capitalize ${product.availability === 'yes' ? 'text-emerald-600' : 'text-rose-600'}`}>
              {product.availability === 'yes' ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>

        <div className="bg-indigo-900 text-white rounded-xl p-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-indigo-200">Discount</p>
            <p className="text-xl font-bold">{product.discount}% OFF</p>
          </div>
          <BadgeDollarSign className="w-8 h-8 text-indigo-300" />
        </div>
      </div>
    </div>
  );
};