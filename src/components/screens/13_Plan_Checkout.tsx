import { MobileFrame } from '../MobileFrame';
import { Button, Card, Input, Checkbox } from '../UIComponents';

interface PlanCheckoutProps {
  onNavigate: (screen: string) => void;
}

export function PlanCheckout({ onNavigate }: PlanCheckoutProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('12_Plan_Detail')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900">Checkout</h1>
        </div>

        <div className="p-6 space-y-6">
          <Card>
            <h3 className="text-slate-900 mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm mb-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Family Plan (Monthly)</span>
                <span className="text-slate-900">$34.99</span>
              </div>
              <div className="text-xs text-slate-500">
                • Max (Golden Retriever)<br />
                • Luna (Persian Cat)
              </div>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between">
              <span className="text-slate-900">Total</span>
              <span className="text-teal-600">$34.99/month</span>
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Payment Method</h3>
            <div className="space-y-3">
              <Input label="Card Number" placeholder="1234 5678 9012 3456" />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Expiry" placeholder="MM/YY" />
                <Input label="CVV" placeholder="123" />
              </div>
              <Input label="Cardholder Name" placeholder="Full name on card" />
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Billing Address</h3>
            <div className="space-y-3">
              <Input placeholder="Street address" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="City" />
                <Input placeholder="ZIP" />
              </div>
              <Input placeholder="Country" />
            </div>
          </Card>

          <Card>
            <Checkbox label="Auto-renew membership (cancel anytime)" checked />
          </Card>

          <Button fullWidth onClick={() => onNavigate('14_Plan_Success')}>
            Activate Membership
          </Button>

          <p className="text-xs text-center text-slate-500">
            By activating, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}
