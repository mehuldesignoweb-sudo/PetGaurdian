import { MobileFrame } from "../MobileFrame";
import { Button } from "../UIComponents";

interface PetLegacyIntroProps {
  onNavigate: (screen: string) => void;
}

export function PetLegacyIntro({ onNavigate }: PetLegacyIntroProps) {
  return (
    <MobileFrame showBottomNav={false}>
      <div className="h-full overflow-y-auto bg-[#F7F0FF] relative px-4 pb-10">

        {/* Back Button */}
        <button
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
          onClick={() => {}}
        >
          ←
        </button>

        {/* Illustration Card */}
        <div className="mt-30 flex justify-center">
          <div className="w-64 h-64 bg-white rounded-2xl shadow-md flex items-center justify-center">
            <img
              src="/assets/pet-legacy-icon.png"
              alt="Pet Legacy Icon"
              className="w-40 h-40 object-contain"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="mt-10 px-1">
          <div className="text-purple-600 font-semibold flex items-center gap-2 text-sm">
            <span>💜</span> PET LEGACY
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mt-2 leading-snug">
            Secure their future, no matter what.
          </h2>

          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Create a legally recognized care plan for your pet. Designate
            guardians, allocate funds, and set care instructions to ensure
            they are always loved.
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="mt-12">
          <Button
            fullWidth
            size="lg"
            onClick={() => onNavigate("29_Legacy_Plan_One")}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full py-4 text-lg shadow-lg"
          >
            Create Legacy Plan
          </Button>

          <button
            onClick={() => {}}
            className="mt-4 w-full text-center text-purple-600 font-medium"
          >
            Learn more about Pet Wills
          </button>
        </div>

      </div>
    </MobileFrame>
  );
}
