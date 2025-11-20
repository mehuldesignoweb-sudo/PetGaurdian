import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface PermissionsScreenProps {
  onNavigate: (screen: string) => void;
}

export function PermissionsScreen({ onNavigate }: PermissionsScreenProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <div className="flex-1">
          <h1 className="text-navy-900 mb-2">Enable permissions</h1>
          <p className="text-slate-600 mb-8">
            To provide the best protection for your pet, we need a few permissions
          </p>

          <div className="space-y-4">
            <Card>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">Location Access</h3>
                  <p className="text-sm text-slate-600">
                    Track your pet in real-time and enable emergency response services
                  </p>
                </div>
              </div>
              <Button variant="primary" fullWidth className="mt-4">
                Allow Location
              </Button>
            </Card>

            <Card>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🔔</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">Notifications</h3>
                  <p className="text-sm text-slate-600">
                    Receive alerts about your pet's safety, deliveries, and important updates
                  </p>
                </div>
              </div>
              <Button variant="primary" fullWidth className="mt-4">
                Allow Notifications
              </Button>
            </Card>
          </div>
        </div>

        <Button fullWidth onClick={() => onNavigate('06_Onboarding_Tutorial')}>
          Continue
        </Button>
      </div>
    </MobileFrame>
  );
}
