import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface MicrochipOptionsProps {
  onNavigate: (screen: string) => void;
}

export function MicrochipOptions({ onNavigate }: MicrochipOptionsProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="bg-white p-6 border-b border-slate-200">
          <button onClick={() => onNavigate('10_Home_Dashboard')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900 mb-1">Microchip & Tracking</h1>
          <p className="text-slate-600">Keep your pet safe and found</p>
        </div>

        <div className="p-6 space-y-4">
          <Card>
            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-3xl">💉</span>
            </div>
            <h3 className="text-slate-900 mb-2">Standard Microchip</h3>
            <p className="text-sm text-slate-600 mb-4">
              Permanent identification chip for your pet. Universally scannable at vet clinics and shelters worldwide.
            </p>
            <ul className="space-y-2 mb-4 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-teal-500">✓</span>
                <span className="text-slate-600">Lifetime registration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500">✓</span>
                <span className="text-slate-600">Free implantation booking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500">✓</span>
                <span className="text-slate-600">24/7 lost pet alerts</span>
              </li>
            </ul>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-teal-600">$49.99</span>
              <span className="text-slate-500 text-sm">one-time</span>
            </div>
            <Button fullWidth onClick={() => onNavigate('27_Microchip_Checkout')}>
              Select & Continue
            </Button>
          </Card>

          <Card>
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-3xl">📡</span>
            </div>
            <h3 className="text-slate-900 mb-2">Smart GPS Tag</h3>
            <p className="text-sm text-slate-600 mb-4">
              Real-time GPS tracking collar attachment. Track your pet's location anytime, anywhere.
            </p>
            <ul className="space-y-2 mb-4 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">✓</span>
                <span className="text-slate-600">Live GPS tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">✓</span>
                <span className="text-slate-600">Safe zone alerts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">✓</span>
                <span className="text-slate-600">30-day battery life</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">✓</span>
                <span className="text-slate-600">Water resistant</span>
              </li>
            </ul>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-blue-600">$89.99</span>
              <span className="text-slate-500 text-sm">+ $9.99/month service</span>
            </div>
            <Button fullWidth onClick={() => onNavigate('27_Microchip_Checkout')}>
              Select & Continue
            </Button>
          </Card>
        </div>
      </div>
    </MobileFrame>
  );
}
