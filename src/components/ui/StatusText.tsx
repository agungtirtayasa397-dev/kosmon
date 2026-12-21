import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  MinusCircle,
  Wrench,
} from 'lucide-react';

export type SemanticTone = 'success' | 'warning' | 'danger' | 'neutral' | 'navy';

interface StatusTextProps {
  tone: SemanticTone;
  label: string;
  withIcon?: boolean;
  className?: string;
}

const TONE_MAP: Record<SemanticTone, { text: string; icon: React.ReactNode }> = {
  success: {
    text: 'text-emerald-700',
    icon: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  },
  warning: {
    text: 'text-amber-700',
    icon: <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  },
  danger: {
    text: 'text-rose-700',
    icon: <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  },
  neutral: {
    text: 'text-slate-600',
    icon: <MinusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  },
  navy: {
    text: 'text-slate-900',
    icon: <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  },
};

export const StatusText: React.FC<StatusTextProps> = ({
  tone,
  label,
  withIcon = true,
  className = '',
}) => {
  const style = TONE_MAP[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${style.text} ${className}`}
    >
      {withIcon && style.icon}
      <span>{label}</span>
    </span>
  );
};
