import { useState } from 'react';
import { MobileFrame } from '../MobileFrame';
import { Button } from '../UIComponents';

interface OnboardingTutorialProps {
  onNavigate: (screen: string) => void;
}

export function OnboardingTutorial({ onNavigate }: OnboardingTutorialProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: '🛡️',
      title: '24/7 Pet Emergency Support',
      description: 'Get instant help in emergencies with our round-the-clock support team',
    },
    {
      icon: '📍',
      title: 'Track Your Pet in Real Time',
      description: 'Always know where your pet is with live GPS tracking',
    },
    {
      icon: '🛒',
      title: 'Shop & Manage Pet Care',
      description: 'Everything your pet needs, delivered to your door',
    },
    {
      icon: '📜',
      title: 'Secure Their Future',
      description: 'Create a legacy plan to ensure your pet is always cared for',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onNavigate('07_Add_Pet_Basic');
    }
  };

  return (
    <MobileFrame>
      <div className="h-full bg-white p-6 flex flex-col">
        <button
          onClick={() => onNavigate('07_Add_Pet_Basic')}
          className="self-end text-teal-600 mb-6"
        >
          Skip
        </button>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-40 h-40 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center mb-8">
            <span className="text-8xl">{slides[currentSlide].icon}</span>
          </div>

          <h1 className="text-navy-900 mb-4 px-8">{slides[currentSlide].title}</h1>
          <p className="text-slate-600 px-8 mb-12">{slides[currentSlide].description}</p>

          <div className="flex gap-2 mb-8">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? 'w-8 bg-teal-500' : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        <Button fullWidth onClick={handleNext}>
          {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
        </Button>
      </div>
    </MobileFrame>
  );
}
