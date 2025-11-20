import { MobileFrame } from '../MobileFrame';
import { Button, Card, Input } from '../UIComponents';

interface CartProps {
  onNavigate: (screen: string) => void;
}

export function Cart({ onNavigate }: CartProps) {
  const cartItems = [
    { name: 'Premium Dog Food', size: '20kg', price: 49.99, quantity: 1, image: '🍖' },
    { name: 'Interactive Cat Toy', size: 'Standard', price: 24.99, quantity: 2, image: '🧶' },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 5.99;
  const total = subtotal + shipping;

  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 flex flex-col">
        <div className="bg-white p-6 border-b border-slate-200">
          <button onClick={() => onNavigate('18_Shop_Home')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900">Shopping Cart</h1>
          <p className="text-slate-600">{cartItems.length} items</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {cartItems.map((item, i) => (
            <Card key={i}>
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{item.image}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-slate-900 mb-1">{item.name}</h4>
                  <p className="text-sm text-slate-600 mb-2">{item.size}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-teal-600">${item.price}</span>
                    <div className="flex items-center gap-2">
                      <button className="w-7 h-7 border border-slate-300 rounded-lg">−</button>
                      <span className="text-sm text-slate-900 min-w-[20px] text-center">{item.quantity}</span>
                      <button className="w-7 h-7 border border-slate-300 rounded-lg">+</button>
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 self-start">✕</button>
              </div>
            </Card>
          ))}

          <Card>
            <div className="flex items-center gap-2">
              <Input placeholder="Enter promo code" />
              <Button variant="secondary">Apply</Button>
            </div>
          </Card>
        </div>

        <div className="bg-white p-6 border-t border-slate-200">
          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Subtotal</span>
              <span className="text-slate-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Shipping</span>
              <span className="text-slate-900">${shipping.toFixed(2)}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between">
              <span className="text-slate-900">Total</span>
              <span className="text-teal-600">${total.toFixed(2)}</span>
            </div>
          </div>
          <Button fullWidth onClick={() => onNavigate('22_Shop_Checkout')}>
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
