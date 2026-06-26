import { useState, useEffect } from 'react';
import { Star, Tag, X, BadgeDollarSign, SlidersHorizontal, RefreshCcw, PackageCheck } from 'lucide-react';

// ==========================================
// 1. TYPES & INTERFACES
// ==========================================
export interface Product {
  id: string;
  productName: string;
  price: number;
  rating: number;
  discount: number;
  availability: string;
  company: string;
}

interface PaginatedResponse {
  total: number;
  page: number;
  per_page: number;
  products: Product[];
}

const CATEGORIES = ["Phone", "Computer", "TV", "Earphone", "Tablet", "Charger", "Mouse", "Keypad", "Bluetooth", "Pendrive", "Remote", "Speaker", "Headset", "Laptop"];

// ==========================================
// 2. PRODUCT CARD COMPONENT
// ==========================================
interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
}

function ProductCard({ product, onViewDetails }: ProductCardProps) {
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
}

// ==========================================
// 3. PRODUCT DETAILS MODAL COMPONENT
// ==========================================
interface ProductModalProps {
  product: Product | null;
  category: string;
  onClose: () => void;
}

function ProductModal({ product, category, onClose }: ProductModalProps) {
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
}

// ==========================================
// 4. MAIN DASHBOARD APPLICATION
// ==========================================
function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [category, setCategory] = useState<string>("Computer");
  const [minPrice] = useState<number>(0);
  const [maxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<string>("price");
  const [order, setOrder] = useState<string>("asc");
  const [page] = useState<number>(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        n: "10",
        page: page.toString(),
        minPrice: minPrice.toString(),
        maxPrice: maxPrice.toString(),
        sortBy,
        order
      });

      const response = await fetch(`http://localhost:5000/categories/${category}/products?${queryParams}`);
      const data: PaginatedResponse = await response.json();
      if (data && data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, sortBy, order, page]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 p-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-indigo-600" />
            <h1 className="text-xl font-bold text-slate-900">AffordMed Store</h1>
          </div>
          <button onClick={fetchProducts} className="p-2 text-slate-500 hover:text-indigo-600 bg-slate-50 rounded-lg">
            <RefreshCcw className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full p-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 bg-white p-5 rounded-xl shadow-sm h-fit space-y-4">
          <div className="flex items-center gap-2 font-semibold border-b pb-3 text-slate-700">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 border rounded-lg text-sm">
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full p-2 border rounded-lg text-sm mb-2">
              <option value="price">Price</option>
              <option value="rating">Rating</option>
              <option value="discount">Discount</option>
            </select>
            <select value={order} onChange={(e) => setOrder(e.target.value)} className="w-full p-2 border rounded-lg text-sm">
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          {loading ? (
            <div className="flex justify-center items-center h-64 text-slate-500 font-medium">Loading products...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 ? (
                <div className="col-span-full text-center py-12 text-slate-400 bg-white border rounded-xl">
                  No products found. Make sure your backend server is running on port 5000!
                </div>
              ) : (
                products.map(prod => (
                  <ProductCard key={prod.id} product={prod} onViewDetails={async (id) => {
                    const res = await fetch(`http://localhost:5000/categories/${category}/products/${id}`);
                    setSelectedProduct(await res.json());
                  }} />
                ))
              )}
            </div>
          )}
        </div>
      </main>

      <ProductModal product={selectedProduct} category={category} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default App;