import { MobileFrame } from '../MobileFrame';
import { Card, Badge } from '../UIComponents';

interface HomeDashboardProps {
  onNavigate: (screen: string) => void;
}

export function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const quickActions = [
    { icon: '🛡️', label: 'Pet Recovery Plan', screen: '11_Plan_List', color: 'from-teal-400 to-teal-500' },
    { icon: '📍', label: 'Track Pet', screen: '15_Track_Map', color: 'from-blue-400 to-blue-500' },
    { icon: '🛒', label: 'Pet Shop', screen: '18_Shop_Home', color: 'from-purple-400 to-purple-500' },
    { icon: '💉', label: 'Buy Microchip', screen: '26_Microchip_Options', color: 'from-orange-400 to-orange-500' },
    { icon: '📜', label: 'Pet Legacy', screen: '28_Legacy_Plan_Intro', color: 'from-pink-400 to-pink-500' },
    { icon: '🏥', label: 'Find Implants', screen: '33_Implants_Intro', color: 'from-green-400 to-green-500' },
  ];

  return (
    <MobileFrame showBottomNav activeTab="home" onNavigate={onNavigate}>
      <div className="h-full bg-slate-50 overflow-y-auto pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-6 rounded-b-3xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-white mb-1">Hi, Abhay 👋</h2>
              <button
                onClick={() => onNavigate('09_Pet_List')}
                className="text-white/90 text-sm flex items-center gap-1"
              >
                Max (Golden Retriever) <span>▼</span>
              </button>
            </div>
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
              🔔
            </button>
          </div>

          <Card className="bg-white/10 backdrop-blur border border-white/20">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-white text-sm">All pets are safe and accounted for</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="p-6">
          <h3 className="text-slate-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => onNavigate(action.screen)}
                className="aspect-square rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow bg-white"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-3`}>
                  <span className="text-3xl">{action.icon}</span>
                </div>
                <span className="text-sm text-slate-700">{action.label}</span>
              </button>
            ))}
          </div>

          {/* Upcoming */}
          <h3 className="text-slate-900 mb-3">Upcoming</h3>
          <Card className="mb-3">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🏥</span>
              </div>
              <div className="flex-1">
                <h4 className="text-slate-900 mb-1">Vet Appointment</h4>
                <p className="text-sm text-slate-600">Max - Annual Checkup</p>
                <p className="text-xs text-slate-500 mt-1">Tomorrow, 2:00 PM</p>
              </div>
              <Badge variant="info">Soon</Badge>
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📦</span>
              </div>
              <div className="flex-1">
                <h4 className="text-slate-900 mb-1">Order Delivery</h4>
                <p className="text-sm text-slate-600">Premium Dog Food - 20kg</p>
                <p className="text-xs text-slate-500 mt-1">Arriving Dec 24</p>
              </div>
              <Badge variant="success">Shipped</Badge>
            </div>
          </Card>

          {/* Recent Activity */}
          <h3 className="text-slate-900 mb-3 mt-8">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-slate-600">Plan renewed successfully</span>
              <span className="text-slate-400 ml-auto">2h ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-slate-600">Max entered safe zone</span>
              <span className="text-slate-400 ml-auto">5h ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">Order #2847 delivered</span>
              <span className="text-slate-400 ml-auto">1d ago</span>
            </div>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}
