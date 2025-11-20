import { MobileFrame } from '../MobileFrame';
import { Button, Input, Select, Checkbox } from '../UIComponents';

interface SignupScreenProps {
  onNavigate: (screen: string) => void;
}

export function SignupScreen({ onNavigate }: SignupScreenProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col overflow-y-auto">
        <button onClick={() => onNavigate('01_Welcome')} className="self-start text-slate-600 mb-6">
          ← Back
        </button>

        <h1 className="text-navy-900 mb-2">Create account</h1>
        <p className="text-slate-600 mb-6">Join PetGuardian today</p>

        <div className="space-y-4 mb-6">
          <Input label="Full Name" placeholder="Enter your full name" />
          <Input label="Email" type="email" placeholder="Enter your email" />
          <Input label="Phone" type="tel" placeholder="Enter your phone number" />
          <Select label="Country" options={['Select country', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Other']} />
          <Input label="Password" type="password" placeholder="Create a password" />
          <Input label="Confirm Password" type="password" placeholder="Re-enter password" />
        </div>

        <div className="mb-6">
          <Checkbox label="I agree to Terms & Privacy Policy" />
        </div>

        <Button fullWidth onClick={() => onNavigate('04_Verify_Account')}>
          Create Account
        </Button>

        <p className="text-sm text-slate-600 text-center mt-6">
          Already have an account?{' '}
          <button onClick={() => onNavigate('02_Login')} className="text-teal-600">
            Log In
          </button>
        </p>
      </div>
    </MobileFrame>
  );
}
