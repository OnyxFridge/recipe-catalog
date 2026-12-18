import type { ReactNode } from 'react';

interface EmptyStateProps {
  emoji: string;
  title: string;
  message: string;
  action?: ReactNode;
}

export default function EmptyState({ emoji, title, message, action }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
      <span className="text-5xl" aria-hidden="true">
        {emoji}
      </span>
      <h2 className="mt-4 text-xl font-bold text-stone-900">{title}</h2>
      <p className="mt-2 text-stone-600">{message}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
