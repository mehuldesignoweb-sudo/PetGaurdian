import { useState } from 'react';
import { MasterIndex } from './components/MasterIndex';
import { WelcomeScreen } from './components/screens/01_Welcome';
import { LoginScreen } from './components/screens/02_Login';
import { SignupScreen } from './components/screens/03_Signup';
import { VerifyAccountScreen } from './components/screens/04_Verify_Account';
import { PermissionsScreen } from './components/screens/05_Permissions';
import { OnboardingTutorial } from './components/screens/06_Onboarding_Tutorial';
import { AddPetBasic } from './components/screens/07_Add_Pet_Basic';
import { AddPetHealth } from './components/screens/08_Add_Pet_Health';
import { PetList } from './components/screens/09_Pet_List';
import { HomeDashboard } from './components/screens/10_Home_Dashboard';
import { PlanList } from './components/screens/11_Plan_List';
import { PlanDetail } from './components/screens/12_Plan_Detail';
import { PlanCheckout } from './components/screens/13_Plan_Checkout';
import { PlanSuccess } from './components/screens/14_Plan_Success';
import { TrackMap } from './components/screens/15_Track_Map';
import { TrackSOS } from './components/screens/16_Track_SOS';
import { ShopHome } from './components/screens/18_Shop_Home';
import { ProductList } from './components/screens/19_Product_List';
import { ProductDetail } from './components/screens/20_Product_Detail';
import { Cart } from './components/screens/21_Cart';
import { ShopCheckout } from './components/screens/22_Shop_Checkout';
import { OrderSuccess } from './components/screens/23_Order_Success';
import { OrdersList } from './components/screens/24_Orders_List';
import { OrderDetail } from './components/screens/25_Order_Detail';
import { MicrochipOptions } from './components/screens/26_Microchip_Options';
import { MicrochipCheckout } from './components/screens/27_Microchip_Checkout';
import { PetLegacyIntro } from './components/screens/LegacyPlanIntro';
import { ChooseGuardianStep1 } from './components/screens/LegacyPlanOne';
import { FinancialProvisionStep2 } from './components/screens/LegacyPlanTwo';
import { CareInstructionsStep3 } from './components/screens/LegacyPlanThree';
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('01_Welcome');

  const screenComponents: Record<string, JSX.Element> = {
    '01_Welcome': <WelcomeScreen onNavigate={setCurrentScreen} />,
    '02_Login': <LoginScreen onNavigate={setCurrentScreen} />,
    '03_Signup': <SignupScreen onNavigate={setCurrentScreen} />,
    '04_Verify_Account': <VerifyAccountScreen onNavigate={setCurrentScreen} />,
    '05_Permissions': <PermissionsScreen onNavigate={setCurrentScreen} />,
    '06_Onboarding_Tutorial': <OnboardingTutorial onNavigate={setCurrentScreen} />,
    '07_Add_Pet_Basic': <AddPetBasic onNavigate={setCurrentScreen} />,
    '08_Add_Pet_Health': <AddPetHealth onNavigate={setCurrentScreen} />,
    '09_Pet_List': <PetList onNavigate={setCurrentScreen} />,
    '10_Home_Dashboard': <HomeDashboard onNavigate={setCurrentScreen} />,
    '11_Plan_List': <PlanList onNavigate={setCurrentScreen} />,
    '12_Plan_Detail': <PlanDetail onNavigate={setCurrentScreen} />,
    '13_Plan_Checkout': <PlanCheckout onNavigate={setCurrentScreen} />,
    '14_Plan_Success': <PlanSuccess onNavigate={setCurrentScreen} />,
    '15_Track_Map': <TrackMap onNavigate={setCurrentScreen} />,
    '16_Track_SOS': <TrackSOS onNavigate={setCurrentScreen} />,
    '18_Shop_Home': <ShopHome onNavigate={setCurrentScreen} />,
    '19_Product_List': <ProductList onNavigate={setCurrentScreen} />,
    '20_Product_Detail': <ProductDetail onNavigate={setCurrentScreen} />,
    '21_Cart': <Cart onNavigate={setCurrentScreen} />,
    '22_Shop_Checkout': <ShopCheckout onNavigate={setCurrentScreen} />,
    '23_Order_Success': <OrderSuccess onNavigate={setCurrentScreen} />,
    '24_Orders_List': <OrdersList onNavigate={setCurrentScreen} />,
    '25_Order_Detail': <OrderDetail onNavigate={setCurrentScreen} />,
    '26_Microchip_Options': <MicrochipOptions onNavigate={setCurrentScreen} />,
    '27_Microchip_Checkout': <MicrochipCheckout onNavigate={setCurrentScreen} />,
    '28_Legacy_Plan_Intro' : <PetLegacyIntro onNavigate={setCurrentScreen}/>,
    "29_Legacy_Plan_One" :  <ChooseGuardianStep1 onNavigate={setCurrentScreen}/>,
    "30_Legacy_Plan_Two" :  <FinancialProvisionStep2 onNavigate={setCurrentScreen} />,
    "30_Legacy_Plan_Three" : <CareInstructionsStep3 onNavigate={setCurrentScreen} />
   
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      {screenComponents[currentScreen] || screenComponents['master-index']}
    </div>
  );
}
