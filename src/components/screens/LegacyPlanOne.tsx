import { MobileFrame } from "../MobileFrame";
import { Button } from "../UIComponents";

interface ChooseGuardianProps {
  onNavigate: (screen: string) => void;
}

export function ChooseGuardianStep1({ onNavigate }: ChooseGuardianStep1Props) {
  return (
    <MobileFrame showBottomNav={false}>
      <div className="h-full bg-[#F8FAFF] flex flex-col relative">

        {/* Header */}
        <div className="px-4 pt-6 pb-3 relative bg-white shadow-sm rounded-b-3xl">
          {/* Back Button */}
          <button
            onClick={() => {}}
            className="absolute left-4 top-6 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow"
          >
            ←
          </button>

          <h2 className="text-center text-lg font-semibold text-slate-900">
            Step 1 of 3
          </h2>

          {/* Progress Bar */}
          <div className="mt-4 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-purple-600 w-1/3 rounded-full"></div>
          </div>
        </div>

        {/* Form Section */}
        <div className="flex-1 px-5 mt-8">
          <h3 className="text-2xl font-bold text-slate-900">Choose Guardians</h3>
          <p className="text-slate-600 mt-1">
            Who should care for your pet if you can't?
          </p>

          {/* Primary Guardian Name */}
          <label className="block mt-6 text-sm font-semibold text-slate-900">
            Primary Guardian Name
          </label>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full mt-1 px-4 py-3 rounded-full bg-white shadow text-sm outline-none"
          />

          {/* Relationship */}
          <label className="block mt-5 text-sm font-semibold text-slate-900">
            Relationship
          </label>
          <input
            type="text"
            placeholder="e.g. Sister, Friend"
            className="w-full mt-1 px-4 py-3 rounded-full bg-white shadow text-sm outline-none"
          />

          {/* Phone Number */}
          <label className="block mt-5 text-sm font-semibold text-slate-900">
            Phone Number
          </label>
          <input
            type="text"
            placeholder="+1..."
            className="w-full mt-1 px-4 py-3 rounded-full bg-white shadow text-sm outline-none"
          />
        </div>

        {/* Bottom Button */}
        <div className="px-4 pb-6 mt-auto">
          <Button
            fullWidth
            size="lg"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full py-4 text-lg shadow-lg"
            onClick={() => {}}
          >
            Next Step
          </Button>
        </div>

      </div>
    </MobileFrame>
  );
}
