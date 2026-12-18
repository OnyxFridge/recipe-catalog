import { content } from '../../data/content';

interface ServingsStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const stepButton =
  'flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg font-semibold text-stone-700 ring-1 ring-stone-300 transition hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-40';

export default function ServingsStepper({ value, onChange, min = 1, max = 24 }: ServingsStepperProps) {
  return (
    <div className="flex items-center gap-3" role="group" aria-label={content.detail.ingredients.servingsLabel}>
      <button
        type="button"
        className={stepButton}
        aria-label={content.detail.ingredients.decrease}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <span aria-hidden="true">{content.icons.minus}</span>
      </button>
      <span className="min-w-[5.5rem] text-center text-sm font-semibold text-stone-800" aria-live="polite">
        {content.common.servingsCount(value)}
      </span>
      <button
        type="button"
        className={stepButton}
        aria-label={content.detail.ingredients.increase}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <span aria-hidden="true">{content.icons.plus}</span>
      </button>
    </div>
  );
}
