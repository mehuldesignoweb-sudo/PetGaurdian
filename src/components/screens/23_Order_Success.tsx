import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface OrderSuccessProps {
  onNavigate: (screen: string) => void;
}

export function OrderSuccess({ onNavigate }: OrderSuccessProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-6xl">✓</span>
          </div>

          <h1 className="text-navy-900 mb-2">Order Placed!</h1>
          <p className="text-slate-600 mb-8 px-8">
            Your order has been confirmed and will be delivered soon
          </p>

          <Card className="w-full mb-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Order ID</span>
                <span className="text-slate-900">#ORD-2024-3847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Items</span>
                <span className="text-slate-900">3 items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total</span>
                <span className="text-teal-600">$105.96</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Expected Delivery</span>
                <span className="text-slate-900">Dec 27-29, 2025</span>
              </div>
            </div>
          </Card>

          <div className="w-full space-y-3">
            <Button fullWidth onClick={() => onNavigate('25_Order_Detail')}>
              Track Order
            </Button>
            <Button variant="secondary" fullWidth onClick={() => onNavigate('18_Shop_Home')}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}
