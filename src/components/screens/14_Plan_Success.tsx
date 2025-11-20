import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface PlanSuccessProps {
  onNavigate: (screen: string) => void;
}

export function PlanSuccess({ onNavigate }: PlanSuccessProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-6xl">🛡️</span>
          </div>

          <h1 className="text-navy-900 mb-2">Plan Activated!</h1>
          <p className="text-slate-600 mb-8 px-8">
            Your Pet Recovery plan is now active and your pets are protected
          </p>

          <Card className="w-full mb-6">
            <h3 className="text-slate-900 mb-3">Plan Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Plan</span>
                <span className="text-slate-900">Family Plan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Pets Covered</span>
                <span className="text-slate-900">Max, Luna</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Next Renewal</span>
                <span className="text-slate-900">Jan 20, 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Amount</span>
                <span className="text-teal-600">$34.99/month</span>
              </div>
            </div>
          </Card>

          <div className="w-full space-y-3">
            <Button variant="secondary" fullWidth>
              📱 View Digital ID Card
            </Button>
            <Button variant="secondary" fullWidth onClick={() => onNavigate('18_Shop_Home')}>
              🏷️ Order Physical ID Tags
            </Button>
          </div>
        </div>

        <Button fullWidth onClick={() => onNavigate('10_Home_Dashboard')}>
          Back to Home
        </Button>
      </div>
    </MobileFrame>
  );
}
