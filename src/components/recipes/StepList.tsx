import { useState } from 'react';
import { content } from '../../data/content';

export default function StepList({ steps }: { steps: string[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setDone((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const percent = steps.length === 0 ? 0 : Math.round((done.size / steps.length) * 100);
  const allDone = steps.length > 0 && done.size === steps.length;

  return (
    <div>
      <div className="mb-4">
        <div className="mb-1 flex items-center justify-between text-sm text-stone-500">
          <span>{content.detail.steps.progress(done.size, steps.length)}</span>
          {allDone && <span className="font-semibold text-emerald-700">{content.detail.steps.complete}</span>}
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-stone-200"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className="h-full rounded-full bg-brand-600 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <ol className="space-y-4">
        {steps.map((step, index) => {
          const isDone = done.has(index);
          return (
            <li
              key={step}
              className={`flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 transition ${
                isDone ? 'ring-emerald-200' : 'ring-stone-200'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-pressed={isDone}
                aria-label={`${content.detail.steps.markDone}: ${content.detail.steps.stepLabel(index + 1)}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  isDone ? 'bg-emerald-600 text-white' : 'bg-brand-100 text-brand-800 hover:bg-brand-200'
                }`}
              >
                {isDone ? content.icons.check : index + 1}
              </button>
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {content.detail.steps.stepLabel(index + 1)}
                </h3>
                <p className={`mt-1 ${isDone ? 'text-stone-400 line-through' : 'text-stone-800'}`}>{step}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
