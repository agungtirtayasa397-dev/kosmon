import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  note?: string;
  tone?: 'default' | 'success' | 'warning' | 'danger';
  onClick?: () => void;
}

const VALUE_COLOR = {
  default: 'text-slate-900',
  success: 'text-emerald-700',
  warning: 'text-amber-700',
  danger: 'text-rose-700',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  note,
  tone = 'default',
  onClick,
}) => {
  const interactiveClasses = onClick
    ? 'text-left transition-colors hover:border-slate-300 hover:bg-slate-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900'
    : '';

  const content = (
    <>
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-semibold tracking-tight tabular-nums ${VALUE_COLOR[tone]}`}>
        {value}
      </p>
      {note && <p className="mt-1.5 text-xs text-slate-500">{note}</p>}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`w-full rounded-xl border border-slate-200 bg-white p-5 ${interactiveClasses}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      {content}
    </div>
  );
};
