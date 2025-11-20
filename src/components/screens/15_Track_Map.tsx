import { MobileFrame } from '../MobileFrame';
import { Button, Badge } from '../UIComponents';

interface TrackMapProps {
  onNavigate: (screen: string) => void;
}

export function TrackMap({ onNavigate }: TrackMapProps) {
  return (
    <MobileFrame showBottomNav activeTab="track" onNavigate={onNavigate}>
      <div className="h-full bg-slate-200 relative">
        {/* Map background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-100 to-purple-100">
          {/* Simulated map grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Pet marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-16 h-16 bg-teal-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-pulse">
                <span className="text-2xl">🐕</span>
              </div>
              <div className="absolute inset-0 bg-teal-500 rounded-full animate-ping opacity-20"></div>
            </div>
          </div>

          {/* Safe zone circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-dashed border-teal-400 rounded-full opacity-40"></div>
        </div>

        {/* Top info card */}
        <div className="absolute top-4 left-4 right-4 bg-white rounded-2xl shadow-lg p-4 z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🐕</span>
              </div>
              <div>
                <h3 className="text-slate-900">Max</h3>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">Online - 2 mins ago</span>
                </div>
              </div>
            </div>
            <Badge variant="success">In Safe Zone</Badge>
          </div>
          <p className="text-sm text-slate-600">
            📍 Central Park, New York, NY
          </p>
        </div>

        {/* Action buttons */}
        <div className="absolute bottom-24 left-4 right-4 space-y-3 z-10">
          <div className="flex gap-3">
            <Button fullWidth onClick={() => {}}>
              📍 Locate Now
            </Button>
            <Button variant="secondary" onClick={() => onNavigate('37_History_Home')}>
              📜 History
            </Button>
          </div>
          
          <Button variant="danger" fullWidth size="lg" onClick={() => onNavigate('16_Track_SOS')}>
            🚨 SOS - Report Emergency
          </Button>
        </div>

        {/* Map controls */}
        <div className="absolute right-4 top-40 flex flex-col gap-2 z-10">
          <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center">
            +
          </button>
          <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center">
            −
          </button>
          <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center">
            📍
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}
