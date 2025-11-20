import { MobileFrame } from '../MobileFrame';
import { Button } from '../UIComponents';

interface VerifyAccountScreenProps {
  onNavigate: (screen: string) => void;
}

export function VerifyAccountScreen({ onNavigate }: VerifyAccountScreenProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <button onClick={() => onNavigate('03_Signup')} className="self-start text-slate-600 mb-6">
          ← Back
        </button>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-5xl">✉️</span>
          </div>

          <h1 className="text-navy-900 mb-2">Verify your account</h1>
          <p className="text-slate-600 mb-8 px-4">
            We've sent a 6-digit code to your email
          </p>

          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                className="w-12 h-14 text-center border-2 border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
              />
            ))}
          </div>

          <p className="text-sm text-slate-600 mb-8">
            Didn't receive code?{' '}
            <button className="text-teal-600">Resend</button>
            <span className="text-slate-400"> (0:45)</span>
          </p>

          <Button fullWidth onClick={() => onNavigate('05_Permissions')}>
            Verify
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
