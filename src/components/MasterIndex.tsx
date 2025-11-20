interface MasterIndexProps {
  onNavigate: (screen: string) => void;
}

export function MasterIndex({ onNavigate }: MasterIndexProps) {
  const screens = [
    // Onboarding & Auth
    { id: '01_Welcome', name: 'Welcome', category: 'Onboarding' },
    { id: '02_Login', name: 'Login', category: 'Onboarding' },
    { id: '03_Signup', name: 'Signup', category: 'Onboarding' },
    { id: '04_Verify_Account', name: 'Verify Account', category: 'Onboarding' },
    { id: '05_Permissions', name: 'Permissions', category: 'Onboarding' },
    { id: '06_Onboarding_Tutorial', name: 'Tutorial', category: 'Onboarding' },
    
    // Pet Setup
    { id: '07_Add_Pet_Basic', name: 'Add Pet - Basic', category: 'Pet Setup' },
    { id: '08_Add_Pet_Health', name: 'Add Pet - Health', category: 'Pet Setup' },
    { id: '09_Pet_List', name: 'Pet List', category: 'Pet Setup' },
    
    // Home & Dashboard
    { id: '10_Home_Dashboard', name: 'Home Dashboard', category: 'Home' },
    
    // Recovery Plans
    { id: '11_Plan_List', name: 'Plans Overview', category: 'Plans' },
    { id: '12_Plan_Detail', name: 'Plan Detail', category: 'Plans' },
    { id: '13_Plan_Checkout', name: 'Plan Checkout', category: 'Plans' },
    { id: '14_Plan_Success', name: 'Plan Success', category: 'Plans' },
    
    // Tracking
    { id: '15_Track_Map', name: 'Track Map', category: 'Tracking' },
    { id: '16_Track_SOS', name: 'SOS Alert', category: 'Tracking' },
    
    // Shop
    { id: '18_Shop_Home', name: 'Shop Home', category: 'Shop' },
    { id: '19_Product_List', name: 'Product List', category: 'Shop' },
    { id: '20_Product_Detail', name: 'Product Detail', category: 'Shop' },
    { id: '21_Cart', name: 'Cart', category: 'Shop' },
    { id: '22_Shop_Checkout', name: 'Shop Checkout', category: 'Shop' },
    { id: '23_Order_Success', name: 'Order Success', category: 'Shop' },
    { id: '24_Orders_List', name: 'Orders List', category: 'Shop' },
    { id: '25_Order_Detail', name: 'Order Detail', category: 'Shop' },
    
    // Microchip
    { id: '26_Microchip_Options', name: 'Microchip Options', category: 'Microchip' },
    { id: '27_Microchip_Checkout', name: 'Microchip Checkout', category: 'Microchip' },
    
    // Legacy
    { id: '30_Legacy_Intro', name: 'Legacy Intro', category: 'Legacy' },
    { id: '31_Legacy_Form', name: 'Legacy Form', category: 'Legacy' },
    { id: '32_Legacy_Summary', name: 'Legacy Summary', category: 'Legacy' },
    
    // Implants
    { id: '33_Implants_Intro', name: 'Implants Intro', category: 'Implants' },
    { id: '34_Implant_Request_Form', name: 'Request Form', category: 'Implants' },
    { id: '35_Implant_Request_Status', name: 'Request Status', category: 'Implants' },
    
    // History
    { id: '37_History_Home', name: 'History Home', category: 'History' },
    { id: '38_Incident_Detail', name: 'Incident Detail', category: 'History' },
    
    // Profile
    { id: '39_Profile_Home', name: 'Profile Home', category: 'Profile' },
    { id: '40_Edit_Profile', name: 'Edit Profile', category: 'Profile' },
    { id: '41_Subscription_Management', name: 'Subscriptions', category: 'Profile' },
    { id: '42_Payment_Methods', name: 'Payment Methods', category: 'Profile' },
    { id: '43_Notification_Settings', name: 'Notifications', category: 'Profile' },
    { id: '44_Language_Region', name: 'Language & Region', category: 'Profile' },
    { id: '45_Help_Support', name: 'Help & Support', category: 'Profile' },
    { id: '46_Logout_Confirm', name: 'Logout Confirm', category: 'Profile' },
    
    // Empty States
    { id: '47_Empty_States', name: 'Empty States', category: 'Empty States' },
  ];

  const categories = Array.from(new Set(screens.map(s => s.category)));

  return (
    <div className="w-full max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
      <div className="mb-8 text-center">
        <h1 className="text-navy-900 mb-2">🐾 PetGuardian - Master Screen Index</h1>
        <p className="text-slate-600">Click any screen thumbnail to view it in detail</p>
        <p className="text-slate-500 text-sm mt-2">Total Screens: {screens.length}</p>
      </div>

      {categories.map((category) => (
        <div key={category} className="mb-8">
          <h2 className="text-teal-600 mb-4 pb-2 border-b border-slate-200">{category}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {screens
              .filter((s) => s.category === category)
              .map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => onNavigate(screen.id)}
                  className="group bg-slate-50 rounded-xl p-3 hover:bg-teal-50 hover:shadow-lg transition-all duration-200 border border-slate-200"
                >
                  <div className="aspect-[9/16] bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg mb-2 flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-50">
                      {getCategoryIcon(category)}
                    </div>
                    <span className="text-xs text-slate-500 absolute bottom-2 left-2 right-2 text-center bg-white/80 rounded px-1 py-0.5">
                      {screen.id}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 group-hover:text-teal-600 transition-colors">
                    {screen.name}
                  </p>
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'Onboarding': '👋',
    'Pet Setup': '🐕',
    'Home': '🏠',
    'Plans': '🛡️',
    'Tracking': '📍',
    'Shop': '🛒',
    'Microchip': '💉',
    'Legacy': '📜',
    'Implants': '🏥',
    'History': '📋',
    'Profile': '👤',
    'Empty States': '📭',
  };
  return icons[category] || '📱';
}
