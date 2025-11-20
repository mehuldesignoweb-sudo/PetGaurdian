interface MobileFrameProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  activeTab?: 'home' | 'track' | 'shop' | 'history' | 'profile';
  onNavigate?: (screen: string) => void;
}

export function MobileFrame({ children, showBottomNav = false, activeTab, onNavigate }: MobileFrameProps) {
  return (
    <div className="relative w-[390px] h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden">
      {/* Status bar */}
      <div className="absolute top-0 left-0 right-0 h-11 bg-white z-50 flex items-center justify-between px-6">
        <span className="text-sm">9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 border border-black rounded-sm relative">
            <div className="absolute right-[-1px] top-1/2 -translate-y-1/2 w-0.5 h-1 bg-black"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-11 pb-[34px] h-full overflow-hidden">
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black rounded-full opacity-40"></div>

      {/* Bottom navigation */}
      {showBottomNav && (
        <div className="absolute bottom-[34px] left-0 right-0 bg-white border-t border-slate-200 px-2 py-2">
          <div className="flex justify-around items-center">
            <NavButton
              icon="🏠"
              label="Home"
              active={activeTab === 'home'}
              onClick={() => onNavigate?.('10_Home_Dashboard')}
            />
            <NavButton
              icon="📍"
              label="Track"
              active={activeTab === 'track'}
              onClick={() => onNavigate?.('15_Track_Map')}
            />
            <NavButton
              icon="🛒"
              label="Shop"
              active={activeTab === 'shop'}
              onClick={() => onNavigate?.('18_Shop_Home')}
            />
            <NavButton
              icon="🕐"
              label="History"
              active={activeTab === 'history'}
              onClick={() => onNavigate?.('37_History_Home')}
            />
            <NavButton
              icon="👤"
              label="Profile"
              active={activeTab === 'profile'}
              onClick={() => onNavigate?.('39_Profile_Home')}
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface NavButtonProps {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavButton({ icon, label, active, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
        active ? 'text-teal-600' : 'text-slate-500'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs">{label}</span>
    </button>
  );
}
