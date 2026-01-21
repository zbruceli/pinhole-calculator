import type { PinholeCalculation } from '../types';

interface PinholeResultsProps {
  calculation: PinholeCalculation;
}

export function PinholeResults({ calculation }: PinholeResultsProps) {
  const diameterDiff = calculation.userPinholeDiameter - calculation.optimalPinholeDiameter;
  const diameterDiffPercent = (diameterDiff / calculation.optimalPinholeDiameter) * 100;

  return (
    <section className="py-6 border-t border-stone-200">
      <div className="flex items-baseline justify-between mb-4 sm:mb-6 gap-4">
        <h2 className="text-xs font-medium uppercase tracking-wider text-stone-400">
          Calculated
        </h2>
        <span className="text-2xl sm:text-3xl font-light text-stone-900 tabular-nums">
          f/{Math.round(calculation.fStop)}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm gap-2">
          <span className="text-stone-500">Optimal diameter</span>
          <div className="flex items-center gap-2">
            <span className="text-stone-900 tabular-nums">
              {calculation.optimalPinholeDiameter.toFixed(3)} mm
            </span>
            {Math.abs(diameterDiffPercent) > 5 && (
              <span className={`text-xs px-1.5 py-0.5 rounded whitespace-nowrap ${
                diameterDiff > 0
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-blue-50 text-blue-700'
              }`}>
                {diameterDiff > 0 ? '+' : ''}{diameterDiffPercent.toFixed(0)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
