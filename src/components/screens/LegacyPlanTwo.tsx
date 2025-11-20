import { MobileFrame } from "../MobileFrame";
import { Button } from "../UIComponents";

interface FinancialProvisionProps {
  onNavigate: (screen: string) => void;
}

export function FinancialProvisionStep2({ onNavigate }: FinancialProvisionProps) {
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
            Step 2 of 3
          </h2>

          {/* Progress Bar */}
          <div className="mt-4 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-purple-600 w-2/3 rounded-full"></div>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 mt-8">
          <h3 className="text-2xl font-bold text-slate-900">Financial Provisions</h3>

          <p className="text-slate-600 mt-1">
            Allocate funds for their ongoing care.
          </p>

          {/* Input Card */}
          <div className="mt-8 bg-white shadow rounded-2xl p-5">
            <label className="block text-sm font-semibold text-slate-900">
              Care Fund Amount ($)
            </label>

            <input
              type="text"
              placeholder="5000"
              className="w-full mt-2 px-4 py-3 rounded-full bg-white shadow text-sm outline-none border border-slate-200"
            />

            <p className="text-slate-500 text-sm mt-3 leading-relaxed">
              This amount will be held in trust and released to the guardian
              monthly for food, vet bills, and essentials.
            </p>
          </div>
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
