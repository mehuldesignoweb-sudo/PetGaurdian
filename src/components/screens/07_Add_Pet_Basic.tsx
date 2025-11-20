import { MobileFrame } from '../MobileFrame';
import { Button, Input, Select } from '../UIComponents';

interface AddPetBasicProps {
  onNavigate: (screen: string) => void;
}

export function AddPetBasic({ onNavigate }: AddPetBasicProps) {
  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col overflow-y-auto">
        <button onClick={() => onNavigate('06_Onboarding_Tutorial')} className="self-start text-slate-600 mb-6">
          ← Back
        </button>

        <h1 className="text-navy-900 mb-2">Let's add your pet</h1>
        <p className="text-slate-600 mb-6">Tell us about your furry friend</p>

        <div className="flex justify-center mb-6">
          <button className="relative">
            <div className="w-32 h-32 bg-slate-200 rounded-full flex items-center justify-center">
              <span className="text-5xl">📷</span>
            </div>
            <div className="absolute bottom-0 right-0 w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white">
              +
            </div>
          </button>
        </div>

        <div className="space-y-4 mb-8">
          <Input label="Pet Name" placeholder="Enter pet's name" />
          <Select
            label="Species"
            options={['Select species', 'Dog', 'Cat', 'Rabbit', 'Bird', 'Other']}
          />
          <Input label="Breed" placeholder="Enter breed" />
          <Select
            label="Gender"
            options={['Select gender', 'Male', 'Female']}
          />
          <Input label="Date of Birth" type="date" />
        </div>

        <Button fullWidth onClick={() => onNavigate('08_Add_Pet_Health')}>
          Next: Health Details
        </Button>
      </div>
    </MobileFrame>
  );
}
