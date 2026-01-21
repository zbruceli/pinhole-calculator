import type { ExposureCalculation } from '../types';
import { formatTime, formatFStop } from '../utils/calculations';

interface ExposureResultsProps {
  calculation: ExposureCalculation;
}

export function ExposureResults({ calculation }: ExposureResultsProps) {
  const hasReciprocityEffect = calculation.compensatedTime > calculation.calculatedTime * 1.05;

  return (
    <section className="py-6 border-t border-stone-200">
      <h2 className="text-xs font-medium uppercase tracking-wider text-stone-400 mb-4 sm:mb-6">
        Exposure
      </h2>

      <div className="bg-stone-900 rounded-xl p-5 sm:p-6 mb-4 sm:mb-6">
        <div className="text-center">
          <div className="text-3xl sm:text-4xl font-light text-white tabular-nums mb-1">
            {formatTime(calculation.compensatedTime)}
          </div>
          <div className="text-xs sm:text-sm text-stone-400">
            recommended exposure
          </div>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center gap-2">
          <span className="text-stone-500">Meter reading</span>
          <span className="text-stone-900 tabular-nums text-right">
            {formatTime(calculation.meteredTime)} @ {formatFStop(calculation.meteredFStop)}
          </span>
        </div>

        <div className="flex justify-between items-center gap-2">
          <span className="text-stone-500">Exposure factor</span>
          <span className="text-stone-900 tabular-nums">
            {calculation.exposureFactor.toFixed(0)}×
          </span>
        </div>

        <div className="flex justify-between items-center gap-2">
          <span className="text-stone-500">Base exposure</span>
          <span className="text-stone-900 tabular-nums">
            {formatTime(calculation.calculatedTime)}
          </span>
        </div>

        {hasReciprocityEffect && (
          <div className="flex justify-between items-start gap-2 pt-2 border-t border-stone-100">
            <span className="text-stone-500">
              Reciprocity
              <span className="text-stone-400 block sm:inline sm:ml-1 text-xs">
                ({calculation.filmStock.name})
              </span>
            </span>
            <span className="text-stone-900 tabular-nums">
              +{formatTime(calculation.compensatedTime - calculation.calculatedTime)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
