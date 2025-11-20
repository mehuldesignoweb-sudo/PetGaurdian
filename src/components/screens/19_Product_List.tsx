import { MobileFrame } from '../MobileFrame';
import { Card, Badge } from '../UIComponents';

interface ProductListProps {
  onNavigate: (screen: string) => void;
}

export function ProductList({ onNavigate }: ProductListProps) {
  const products = Array(8).fill(null).map((_, i) => ({
    name: 'Premium Dog Food',
    brand: 'PetNutrition',
    price: '$49.99',
    rating: 4.8,
    reviews: 234,
    image: '🍖',
  }));

  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('18_Shop_Home')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900 mb-3">Dog Food</h1>
          
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-100 rounded-full text-sm">
              🎛️ Filter
            </button>
            <button className="px-4 py-2 bg-slate-100 rounded-full text-sm">
              ⬇️ Sort
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-2 gap-3">
          {products.map((product, i) => (
            <Card key={i} className="p-3" onClick={() => onNavigate('20_Product_Detail')}>
              <div className="w-full aspect-square bg-slate-100 rounded-xl flex items-center justify-center mb-2">
                <span className="text-5xl">{product.image}</span>
              </div>
              <h4 className="text-sm text-slate-900 mb-1">{product.name}</h4>
              <p className="text-xs text-slate-500 mb-2">{product.brand}</p>
              <div className="flex items-center justify-between mb-2">
                <span className="text-teal-600">{product.price}</span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-amber-500">★</span>
                <span className="text-slate-600">{product.rating}</span>
                <span className="text-slate-400">({product.reviews})</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MobileFrame>
  );
}
