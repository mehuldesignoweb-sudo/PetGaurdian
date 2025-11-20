import { MobileFrame } from '../MobileFrame';
import { Button, Input } from '../UIComponents';

interface LoginScreenProps {
  onNavigate: (screen: string) => void;
}

export function LoginScreen({ onNavigate }: LoginScreenProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <button onClick={() => onNavigate('01_Welcome')} className="self-start text-slate-600 mb-6">
          ← Back
        </button>

        <div className="flex-1">
          <h1 className="text-navy-900 mb-2">Welcome back</h1>
          <p className="text-slate-600 mb-8">Log in to your account</p>

          <div className="space-y-4 mb-6">
            <Input label="Email or Phone" placeholder="Enter your email or phone" />
            <Input label="Password" type="password" placeholder="Enter your password" />
          </div>

          <button className="text-teal-600 text-sm mb-8">Forgot password?</button>

          <Button fullWidth onClick={() => onNavigate('10_Home_Dashboard')}>
            Log In
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full py-3 border border-slate-300 rounded-3xl flex items-center justify-center gap-2">
              <span>🔍</span>
              <span>Continue with Google</span>
            </button>
            <button className="w-full py-3 border border-slate-300 rounded-3xl flex items-center justify-center gap-2">
              <span>🍎</span>
              <span>Continue with Apple</span>
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-600 text-center">
          New here?{' '}
          <button onClick={() => onNavigate('03_Signup')} className="text-teal-600">
            Create an account
          </button>
        </p>
      </div>
    </MobileFrame>
  );
}
