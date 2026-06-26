import React from 'react';
import { Star, Tag } from 'lucide-react';
import { Product } from '../App';

interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col justify-between">
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase px-2 py-1 bg-indigo-50 text-indigo-600 rounded">
            {product.company}
          </span>
          <span className={`text-xs px-2 py-1 rounded font-medium ${
            product.availability === 'yes' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
          }`}>
            {product.availability === 'yes' ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        
        <h3 className="font-semibold text-slate-800 text-lg mb-1">{product.productName}</h3>

        <div className="flex items-center gap-1 text-amber-500 text-sm font-medium mb-4">
          <Star className="w-4 h-4 fill-amber-500" />
          <span>{product.rating} / 5</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900">${product.price}</span>
          {product.discount > 0 && (
            <span className="text-xs font-semibold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded flex items-center gap-0.5">
              <Tag className="w-3 h-3" /> {product.discount}% OFF
            </span>
          )}
        </div>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <button 
          onClick={() => onViewDetails(product.id)}
          className="w-full text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-white border border-slate-200 py-2 rounded-lg"
        >
          View Details
        </button>
      </div>
    </div>
  );
};