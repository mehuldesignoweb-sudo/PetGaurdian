import { MobileFrame } from '../MobileFrame';
import { Card, Badge } from '../UIComponents';

interface ShopHomeProps {
  onNavigate: (screen: string) => void;
}

export function ShopHome({ onNavigate }: ShopHomeProps) {
  const categories = ['All', 'Dog', 'Cat', 'Food', 'Toys', 'Medicine', 'Accessories'];
  
  const products = [
    { name: 'Premium Dog Food', price: '$49.99', rating: 4.8, image: '🍖', discount: '15% OFF' },
    { name: 'Interactive Cat Toy', price: '$24.99', rating: 4.9, image: '🧶', discount: null },
    { name: 'Pet ID Tag', price: '$12.99', rating: 5.0, image: '🏷️', discount: null },
    { name: 'Dog Leash & Collar', price: '$34.99', rating: 4.7, image: '🦴', discount: null },
  ];

  return (
    <MobileFrame showBottomNav activeTab="shop" onNavigate={onNavigate}>
      <div className="h-full bg-slate-50 overflow-y-auto pb-20">
        {/* Header */}
        <div className="bg-white p-6 pb-4">
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              placeholder="Search food, toys, medicine..."
              className="flex-1 px-4 py-3 bg-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={() => onNavigate('21_Cart')}
              className="w-12 h-12 bg-teal-500 text-white rounded-2xl flex items-center justify-center relative"
            >
              🛒
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                2
              </span>
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded-full whitespace-nowrap ${
                  i === 0 ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Banner */}
        <div className="p-6 pt-4">
          <Card className="bg-gradient-to-br from-teal-400 to-teal-500 text-white">
            <h3 className="text-white mb-2">Special Offer!</h3>
            <p className="text-white/90 text-sm mb-3">
              15% off for microchipped pets
            </p>
            <Badge className="bg-white text-teal-600">Use code: CHIP15</Badge>
          </Card>
        </div>

        {/* Recommended for Max */}
        <div className="px-6 mb-6">
          <h3 className="text-slate-900 mb-3">Recommended for Max</h3>
          <div className="grid grid-cols-2 gap-3">
            {products.map((product, i) => (
              <Card key={i} className="p-3" onClick={() => onNavigate('20_Product_Detail')}>
                {product.discount && (
                  <Badge variant="danger" className="mb-2 text-xs">
                    {product.discount}
                  </Badge>
                )}
                <div className="w-full aspect-square bg-slate-100 rounded-xl flex items-center justify-center mb-2">
                  <span className="text-5xl">{product.image}</span>
                </div>
                <h4 className="text-sm text-slate-900 mb-1">{product.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-teal-600">{product.price}</span>
                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-amber-500">★</span>
                    <span className="text-slate-600">{product.rating}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Best Sellers */}
        <div className="px-6 mb-6">
          <h3 className="text-slate-900 mb-3">Best Sellers</h3>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Card key={i} className="flex gap-3" onClick={() => onNavigate('20_Product_Detail')}>
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">🦴</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-slate-900 mb-1">Premium Dog Treats</h4>
                  <p className="text-xs text-slate-600 mb-2">Organic, grain-free</p>
                  <div className="flex items-center justify-between">
                    <span className="text-teal-600">$18.99</span>
                    <Badge variant="success">In Stock</Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}
