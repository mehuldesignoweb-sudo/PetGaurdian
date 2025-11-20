import { MobileFrame } from '../MobileFrame';
import { Card, Badge } from '../UIComponents';

interface OrderDetailProps {
  onNavigate: (screen: string) => void;
}

export function OrderDetail({ onNavigate }: OrderDetailProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('24_Orders_List')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-navy-900 mb-1">#ORD-2024-3847</h1>
              <p className="text-slate-600">Placed on Dec 20, 2025</p>
            </div>
            <Badge variant="info">Shipped</Badge>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Tracking */}
          <Card>
            <h3 className="text-slate-900 mb-4">Delivery Status</h3>
            <div className="space-y-3">
              {[
                { step: 'Order Placed', date: 'Dec 20, 2:30 PM', done: true },
                { step: 'Order Confirmed', date: 'Dec 20, 3:15 PM', done: true },
                { step: 'Shipped', date: 'Dec 21, 10:00 AM', done: true },
                { step: 'Out for Delivery', date: 'Expected Dec 24', done: false },
                { step: 'Delivered', date: 'Pending', done: false },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      item.done ? 'bg-teal-500' : 'bg-slate-200'
                    }`}>
                      {item.done && <span className="text-white text-xs">✓</span>}
                    </div>
                    {i < 4 && (
                      <div className={`w-0.5 h-8 ${item.done ? 'bg-teal-500' : 'bg-slate-200'}`} />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className={`text-sm ${item.done ? 'text-slate-900' : 'text-slate-500'}`}>
                      {item.step}
                    </p>
                    <p className="text-xs text-slate-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Items */}
          <Card>
            <h3 className="text-slate-900 mb-3">Order Items</h3>
            <div className="space-y-3">
              {[
                { name: 'Premium Dog Food', size: '20kg', qty: 1, price: '$49.99', image: '🍖' },
                { name: 'Interactive Cat Toy', size: 'Standard', qty: 2, price: '$24.99', image: '🧶' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 pb-3 border-b border-slate-100 last:border-0">
                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{item.image}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm text-slate-900 mb-1">{item.name}</h4>
                    <p className="text-xs text-slate-600">{item.size} • Qty: {item.qty}</p>
                  </div>
                  <span className="text-sm text-slate-900">{item.price}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Delivery Address */}
          <Card>
            <h3 className="text-slate-900 mb-2">Delivery Address</h3>
            <div className="text-sm text-slate-600">
              <p className="text-slate-900 mb-1">John Doe</p>
              <p>123 Park Avenue, Apt 4B</p>
              <p>New York, NY 10001</p>
              <p className="mt-2">+1 (555) 123-4567</p>
            </div>
          </Card>

          {/* Payment */}
          <Card>
            <h3 className="text-slate-900 mb-3">Payment Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="text-slate-900">$99.97</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Delivery</span>
                <span className="text-slate-900">$5.99</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between">
                <span className="text-slate-900">Total Paid</span>
                <span className="text-teal-600">$105.96</span>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <div className="w-10 h-6 bg-slate-900 rounded flex items-center justify-center text-white text-xs">
                  VISA
                </div>
                <span className="text-xs text-slate-600">•••• 4242</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </MobileFrame>
  );
}
