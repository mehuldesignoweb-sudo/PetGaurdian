import { MobileFrame } from '../MobileFrame';
import { Button, Card } from '../UIComponents';

interface TrackSOSProps {
  onNavigate: (screen: string) => void;
}

export function TrackSOS({ onNavigate }: TrackSOSProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-gradient-to-b from-red-500 to-red-600 p-6 flex flex-col text-white">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 animate-pulse">
            <span className="text-7xl">🚨</span>
          </div>

          <h1 className="text-white mb-3">Emergency Mode Active</h1>
          <p className="text-white/90 mb-8 px-4">
            Emergency alert activated for Max
          </p>

          <Card className="w-full bg-white/10 backdrop-blur border border-white/20 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-500">✓</span>
                </div>
                <div className="text-left">
                  <p className="text-white">Alert sent to Support</p>
                  <p className="text-xs text-white/70">Just now</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-500">✓</span>
                </div>
                <div className="text-left">
                  <p className="text-white">Emergency team notified</p>
                  <p className="text-xs text-white/70">30 seconds ago</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                  <span className="text-white">⋯</span>
                </div>
                <div className="text-left">
                  <p className="text-white">Help on the way</p>
                  <p className="text-xs text-white/70">ETA: 8-12 minutes</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="w-full space-y-3">
            <Button variant="primary" fullWidth size="lg" className="bg-white text-red-600 hover:bg-white/90">
              📞 Call Support Now
            </Button>
            
            <Button variant="ghost" fullWidth className="text-white border-2 border-white/30 hover:bg-white/10">
              ⚠️ Cancel SOS (False Alarm)
            </Button>
          </div>
        </div>

        <p className="text-xs text-white/70 text-center">
          Emergency contact and location shared with response team
        </p>
      </div>
    </MobileFrame>
  );
}
