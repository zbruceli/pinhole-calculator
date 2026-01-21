import { SHUTTER_SPEEDS } from '../utils/calculations';

interface ShutterSpeedSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

function formatShutterSpeed(seconds: number): string {
  if (seconds < 1) {
    const denominator = Math.round(1 / seconds);
    return `1/${denominator}`;
  }
  return `${seconds}s`;
}

export function ShutterSpeedSelector({ value, onChange }: ShutterSpeedSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-stone-600">
        Shutter Speed
      </label>
      <select
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full px-3 py-2.5 bg-amber-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%23a8a29e%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.168l3.71-3.938a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_0.5rem_center] bg-[length:1.25rem_1.25rem] pr-8"
      >
        {SHUTTER_SPEEDS.map((speed) => (
          <option key={speed} value={speed}>
            {formatShutterSpeed(speed)}
          </option>
        ))}
      </select>
    </div>
  );
}
