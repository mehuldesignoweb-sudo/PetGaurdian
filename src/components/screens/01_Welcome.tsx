import { MobileFrame } from '../MobileFrame';
import { Button } from '../UIComponents';

interface WelcomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  return (
    <MobileFrame>
      <div className="h-full flex flex-col items-center justify-between p-6 bg-gradient-to-b from-teal-50 to-white">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-48 h-48 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-8xl">🐾</span>
          </div>
          <h1 className="text-navy-900 mb-2">PetGuardian</h1>
          <p className="text-slate-600 max-w-xs">
            Protect, track & care for your pet, 24/7
          </p>
        </div>

        <div className="w-full space-y-3">
          <Button fullWidth onClick={() => onNavigate('03_Signup')}>
            Get Started
          </Button>
          <Button variant="secondary" fullWidth onClick={() => onNavigate('02_Login')}>
            Log In
          </Button>
          <p className="text-xs text-slate-500 text-center mt-4">
            By continuing you agree to our Terms & Privacy
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}
