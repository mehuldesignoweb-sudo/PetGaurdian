import { useState } from 'react';
import { MobileFrame } from '../MobileFrame';
import { Button, Card, Badge } from '../UIComponents';

interface ProductDetailProps {
  onNavigate: (screen: string) => void;
}

export function ProductDetail({ onNavigate }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <MobileFrame>
      <div className="h-full bg-white overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b border-slate-200 z-10 flex items-center justify-between">
          <button onClick={() => onNavigate('18_Shop_Home')} className="text-slate-600">
            ← Back
          </button>
          <button
            onClick={() => onNavigate('21_Cart')}
            className="text-slate-600 relative"
          >
            🛒
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
              2
            </span>
          </button>
        </div>

        <div className="w-full aspect-square bg-slate-100 flex items-center justify-center">
          <span className="text-9xl">🍖</span>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <Badge variant="success" className="mb-2">In Stock</Badge>
              <h1 className="text-slate-900 mb-1">Premium Dog Food</h1>
              <p className="text-slate-600">PetNutrition Pro</p>
            </div>
            <div className="text-right">
              <div className="text-teal-600 mb-1">$49.99</div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-amber-500">★</span>
                <span className="text-slate-600">4.8</span>
                <span className="text-slate-400">(234)</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-slate-900 mb-2">Size</h3>
            <div className="flex gap-2">
              {['5kg', '10kg', '20kg'].map((size, i) => (
                <button
                  key={size}
                  className={`px-4 py-2 border-2 rounded-xl ${
                    i === 2 ? 'border-teal-500 bg-teal-50' : 'border-slate-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-slate-900 mb-2">Description</h3>
            <p className="text-sm text-slate-600">
              Premium quality dog food made with real chicken, vegetables, and essential nutrients. 
              Perfect for adult dogs of all breeds. Grain-free formula supports healthy digestion.
            </p>
          </div>

          <Card className="mb-6 bg-teal-50">
            <h3 className="text-slate-900 mb-2">Best For</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Adult Dog</Badge>
              <Badge>Large Breed</Badge>
              <Badge>Active</Badge>
            </div>
          </Card>

          <div className="mb-6">
            <h3 className="text-slate-900 mb-2">Quantity</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-slate-300 rounded-xl"
              >
                −
              </button>
              <span className="text-slate-900 min-w-[40px] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border border-slate-300 rounded-xl"
              >
                +
              </button>
            </div>
          </div>

          <Button fullWidth size="lg" onClick={() => onNavigate('21_Cart')}>
            Add to Cart - ${(49.99 * quantity).toFixed(2)}
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
