import { MobileFrame } from "../MobileFrame";
import { Button } from "../UIComponents";

interface CareInstructionsProps {
  onNavigate: (screen: string) => void;
}

export function CareInstructionsStep3({ onNavigate }: CareInstructionsProps) {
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
            Step 3 of 3
          </h2>

          {/* Progress Bar */}
          <div className="mt-4 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-purple-600 w-full rounded-full"></div>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 mt-8">
          <h3 className="text-2xl font-bold text-slate-900">Care Instructions</h3>
          <p className="text-slate-600 mt-1">
            Daily routines, diet, and medical needs.
          </p>

          {/* Dietary Needs */}
          <label className="block mt-6 text-sm font-semibold text-slate-900">
            Dietary Needs
          </label>
          <textarea
            placeholder="Brand of food, feeding times..."
            className="w-full mt-2 px-4 py-3 rounded-2xl bg-white shadow text-sm outline-none min-h-[120px] resize-none border border-slate-200"
          ></textarea>

          {/* Daily Routine */}
          <label className="block mt-6 text-sm font-semibold text-slate-900">
            Daily Routine
          </label>
          <textarea
            placeholder="Walks, sleeping habits..."
            className="w-full mt-2 px-4 py-3 rounded-2xl bg-white shadow text-sm outline-none min-h-[120px] resize-none border border-slate-200"
          ></textarea>
        </div>

        {/* Bottom Button */}
        <div className="px-4 pb-6 mt-auto">
          <Button
            fullWidth
            size="lg"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full py-4 text-lg shadow-lg"
            onClick={() => {}}
          >
            Review & Save
          </Button>
        </div>

      </div>
    </MobileFrame>
  );
}
