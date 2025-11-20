import { MobileFrame } from '../MobileFrame';
import { Button, Card, Badge } from '../UIComponents';

interface PetListProps {
  onNavigate: (screen: string) => void;
}

export function PetList({ onNavigate }: PetListProps) {
  const pets = [
    {
      name: 'Max',
      species: 'Dog',
      breed: 'Golden Retriever',
      status: 'Plan Active',
      tracking: true,
      image: '🐕',
    },
    {
      name: 'Luna',
      species: 'Cat',
      breed: 'Persian',
      status: 'Plan Active',
      tracking: true,
      image: '🐈',
    },
    {
      name: 'Charlie',
      species: 'Dog',
      breed: 'Beagle',
      status: 'No Plan',
      tracking: false,
      image: '🐕',
    },
  ];

  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 p-6 flex flex-col">
        <button onClick={() => onNavigate('10_Home_Dashboard')} className="self-start text-slate-600 mb-4">
          ← Back
        </button>

        <h1 className="text-navy-900 mb-2">Your Pets</h1>
        <p className="text-slate-600 mb-6">Select a pet to manage or add a new one</p>

        <div className="space-y-3 mb-6 flex-1 overflow-y-auto">
          {pets.map((pet, index) => (
            <Card key={index} onClick={() => onNavigate('10_Home_Dashboard')}>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
                  {pet.image}
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900">{pet.name}</h3>
                  <p className="text-sm text-slate-600">{pet.breed}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant={pet.status === 'Plan Active' ? 'success' : 'warning'}>
                      {pet.status}
                    </Badge>
                    {pet.tracking && (
                      <Badge variant="info">Tracking On</Badge>
                    )}
                  </div>
                </div>
                <span className="text-slate-400">›</span>
              </div>
            </Card>
          ))}
        </div>

        <Button fullWidth onClick={() => onNavigate('07_Add_Pet_Basic')}>
          + Add Another Pet
        </Button>
      </div>
    </MobileFrame>
  );
}
