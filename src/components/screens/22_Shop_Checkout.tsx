import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface ShopCheckoutProps {
  onNavigate: (screen: string) => void;
}

export function ShopCheckout({ onNavigate }: ShopCheckoutProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('21_Cart')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900">Checkout</h1>
        </div>

        <div className="p-6 space-y-4">
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-slate-900">Delivery Address</h3>
              <button className="text-teal-600 text-sm">Change</button>
            </div>
            <div className="text-sm text-slate-600">
              <p className="text-slate-900 mb-1">John Doe</p>
              <p>123 Park Avenue, Apt 4B</p>
              <p>New York, NY 10001</p>
              <p className="mt-1">+1 (555) 123-4567</p>
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Delivery Options</h3>
            <div className="space-y-2">
              <button className="w-full p-3 border-2 border-teal-500 bg-teal-50 rounded-xl text-left">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-slate-900">Standard Delivery</p>
                    <p className="text-xs text-slate-600">3-5 business days</p>
                  </div>
                  <span className="text-teal-600">$5.99</span>
                </div>
              </button>
              <button className="w-full p-3 border-2 border-slate-200 rounded-xl text-left">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-slate-900">Express Delivery</p>
                    <p className="text-xs text-slate-600">1-2 business days</p>
                  </div>
                  <span className="text-slate-600">$12.99</span>
                </div>
              </button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-slate-900">Payment Method</h3>
              <button className="text-teal-600 text-sm">Change</button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-slate-900 rounded flex items-center justify-center text-white text-xs">
                VISA
              </div>
              <div className="text-sm text-slate-600">
                •••• •••• •••• 4242
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm mb-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Premium Dog Food x1</span>
                <span className="text-slate-900">$49.99</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Interactive Cat Toy x2</span>
                <span className="text-slate-900">$49.98</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Delivery</span>
                <span className="text-slate-900">$5.99</span>
              </div>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between">
              <span className="text-slate-900">Total</span>
              <span className="text-teal-600">$105.96</span>
            </div>
          </Card>

          <Button fullWidth size="lg" onClick={() => onNavigate('23_Order_Success')}>
            Place Order
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
