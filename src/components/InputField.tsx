interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
}

export function InputField({
  label,
  value,
  onChange,
  unit,
  min = 0,
  max,
  step = 1,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-stone-600">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          min={min}
          max={max}
          step={step}
          className="w-full px-3 py-2.5 bg-amber-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400"
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
