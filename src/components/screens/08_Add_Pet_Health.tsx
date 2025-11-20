import { useState } from 'react';
import { MobileFrame } from '../MobileFrame';
import { Button, Input, TextArea } from '../UIComponents';

interface AddPetHealthProps {
  onNavigate: (screen: string) => void;
}

export function AddPetHealth({ onNavigate }: AddPetHealthProps) {
  const [hasChip, setHasChip] = useState<'yes' | 'no' | null>(null);

  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col overflow-y-auto">
        <button onClick={() => onNavigate('07_Add_Pet_Basic')} className="self-start text-slate-600 mb-6">
          ← Back
        </button>

        <h1 className="text-navy-900 mb-2">Health & Safety Info</h1>
        <p className="text-slate-600 mb-6">Help us keep your pet safe</p>

        <div className="space-y-4 mb-6">
          <TextArea
            label="Medical Conditions"
            placeholder="List any allergies, medications, or conditions"
            rows={3}
          />
          
          <Input label="Current Vet Clinic" placeholder="Clinic name" />
          <Input label="Vet Phone Number" type="tel" placeholder="Vet contact number" />
          
          <Input label="Emergency Contact Name" placeholder="Contact name" />
          <Input label="Emergency Contact Phone" type="tel" placeholder="Contact number" />
          
          <div>
            <label className="block text-slate-700 mb-3">Microchip Status</label>
            <div className="space-y-2">
              <button
                onClick={() => setHasChip('yes')}
                className={`w-full p-4 border-2 rounded-2xl text-left transition-colors ${
                  hasChip === 'yes'
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    hasChip === 'yes' ? 'border-teal-500' : 'border-slate-300'
                  }`}>
                    {hasChip === 'yes' && <div className="w-3 h-3 bg-teal-500 rounded-full" />}
                  </div>
                  <span>My pet is microchipped</span>
                </div>
              </button>
              
              <button
                onClick={() => setHasChip('no')}
                className={`w-full p-4 border-2 rounded-2xl text-left transition-colors ${
                  hasChip === 'no'
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    hasChip === 'no' ? 'border-teal-500' : 'border-slate-300'
                  }`}>
                    {hasChip === 'no' && <div className="w-3 h-3 bg-teal-500 rounded-full" />}
                  </div>
                  <span>My pet needs a microchip</span>
                </div>
              </button>
            </div>
          </div>

          {hasChip === 'yes' && (
            <Input label="Microchip ID" placeholder="Enter microchip number" />
          )}
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => onNavigate('07_Add_Pet_Basic')}>
            Back
          </Button>
          <Button fullWidth onClick={() => onNavigate('10_Home_Dashboard')}>
            Save Pet
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
