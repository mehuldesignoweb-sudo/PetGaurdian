import { MobileFrame } from '../MobileFrame';
import { Button, Card, Input, Select } from '../UIComponents';

interface MicrochipCheckoutProps {
  onNavigate: (screen: string) => void;
}

export function MicrochipCheckout({ onNavigate }: MicrochipCheckoutProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('26_Microchip_Options')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900">Checkout</h1>
        </div>

        <div className="p-6 space-y-6">
          <Card>
            <h3 className="text-slate-900 mb-3">Order Summary</h3>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">💉</span>
              </div>
              <div className="flex-1">
                <h4 className="text-slate-900 mb-1">Standard Microchip</h4>
                <p className="text-sm text-slate-600">For: Max (Golden Retriever)</p>
              </div>
              <span className="text-teal-600">$49.99</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between">
              <span className="text-slate-900">Total</span>
              <span className="text-teal-600">$49.99</span>
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Assign to Pet</h3>
            <Select options={['Max (Golden Retriever)', 'Luna (Persian Cat)', 'Charlie (Beagle)']} />
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Implantation Appointment</h3>
            <p className="text-sm text-slate-600 mb-3">
              Book a free appointment at a partner vet clinic near you
            </p>
            <div className="space-y-3">
              <Input label="Preferred Date" type="date" />
              <Select label="Preferred Time" options={['Morning (9AM - 12PM)', 'Afternoon (12PM - 5PM)', 'Evening (5PM - 8PM)']} />
              <Input label="Nearest City" placeholder="Enter your city" />
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Payment Method</h3>
            <div className="space-y-3">
              <Input placeholder="Card Number" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="MM/YY" />
                <Input placeholder="CVV" />
              </div>
            </div>
          </Card>

          <Button fullWidth onClick={() => onNavigate('14_Plan_Success')}>
            Complete Purchase
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
