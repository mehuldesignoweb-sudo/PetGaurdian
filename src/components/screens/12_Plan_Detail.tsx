import { MobileFrame } from '../MobileFrame';
import { Button, Card, Select, Checkbox } from '../UIComponents';

interface PlanDetailProps {
  onNavigate: (screen: string) => void;
}

export function PlanDetail({ onNavigate }: PlanDetailProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('11_Plan_List')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900 mb-1">Family Plan</h1>
          <p className="text-slate-600">Complete pet protection for your whole family</p>
        </div>

        <div className="p-6 space-y-6">
          <Card>
            <h3 className="text-slate-900 mb-3">What's Included</h3>
            <ul className="space-y-3">
              {[
                '24/7 Emergency hotline access',
                'Lost pet recovery service',
                'Emergency veterinary transport',
                'Up to $15,000 medical coverage',
                'Coverage for up to 3 pets',
                'Priority support line',
                'Digital and physical ID tags',
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-teal-500 mt-0.5 text-lg">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Coverage Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Emergency vet fees</span>
                <span className="text-slate-900">Up to $15,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Transport incidents</span>
                <span className="text-slate-900">Unlimited</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Number of pets</span>
                <span className="text-slate-900">Up to 3</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Billing Frequency</h3>
            <Select options={['Monthly - $34.99', 'Annual - $349.99 (Save 16%)']} />
          </Card>

          <Card>
            <h3 className="text-slate-900 mb-3">Select Pets to Include</h3>
            <div className="space-y-3">
              <Checkbox label="Max (Golden Retriever)" checked />
              <Checkbox label="Luna (Persian Cat)" checked />
              <Checkbox label="Charlie (Beagle)" />
            </div>
          </Card>

          <Card className="bg-teal-50 border-teal-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-700">Total</span>
              <span className="text-teal-600">$34.99/month</span>
            </div>
            <p className="text-xs text-slate-600">Billed monthly • Cancel anytime</p>
          </Card>

          <Button fullWidth onClick={() => onNavigate('13_Plan_Checkout')}>
            Continue to Payment
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
