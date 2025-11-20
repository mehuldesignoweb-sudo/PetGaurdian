import { MobileFrame } from '../MobileFrame';
import { Button, Card, Badge } from '../UIComponents';

interface PlanListProps {
  onNavigate: (screen: string) => void;
}

export function PlanList({ onNavigate }: PlanListProps) {
  const plans = [
    {
      name: 'Single Pet Plan',
      price: '$19.99',
      period: '/month',
      features: ['24/7 Emergency Support', 'Lost Pet Recovery', 'Emergency Transport', 'Up to $5,000 Coverage'],
      recommended: false,
    },
    {
      name: 'Family Plan',
      price: '$34.99',
      period: '/month',
      features: ['Up to 3 Pets', '24/7 Emergency Support', 'Lost Pet Recovery', 'Emergency Transport', 'Up to $15,000 Coverage', 'Priority Support'],
      recommended: true,
    },
    {
      name: 'Premium Plan',
      price: '$49.99',
      period: '/month',
      features: ['Unlimited Pets', '24/7 Emergency Support', 'Lost Pet Recovery', 'Emergency Transport', 'Up to $25,000 Coverage', 'Priority Support', 'Pet Legacy Services'],
      recommended: false,
    },
  ];

  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 z-10">
          <button onClick={() => onNavigate('10_Home_Dashboard')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900 mb-1">Pet Recovery Plans</h1>
          <p className="text-slate-600">Choose the best protection for your pet</p>
        </div>

        <div className="p-6 space-y-4">
          {plans.map((plan, index) => (
            <Card key={index} className="relative">
              {plan.recommended && (
                <Badge variant="success" className="absolute -top-2 right-4">
                  Recommended
                </Badge>
              )}
              <h3 className="text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-teal-600">{plan.price}</span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-teal-500 mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button fullWidth onClick={() => onNavigate('12_Plan_Detail')}>
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </MobileFrame>
  );
}
