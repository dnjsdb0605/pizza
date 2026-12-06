import React from 'react';

interface FractionDisplayProps {
  numerator: number | string;
  denominator: number | string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  colorClass?: string;
  barClass?: string;
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    text: 'text-xl leading-none',
    bar: 'h-[2.5px] min-w-[22px] my-0.5',
    padding: 'px-1',
  },
  md: {
    text: 'text-2xl sm:text-3xl leading-none',
    bar: 'h-[3px] min-w-[30px] my-1',
    padding: 'px-1.5',
  },
  lg: {
    text: 'text-3xl sm:text-4xl leading-none',
    bar: 'h-[4px] min-w-[40px] my-1.5',
    padding: 'px-2',
  },
  xl: {
    text: 'text-4xl sm:text-5xl leading-none',
    bar: 'h-[4.5px] min-w-[48px] my-1.5',
    padding: 'px-2',
  },
};

export const FractionDisplay: React.FC<FractionDisplayProps> = ({
  numerator,
  denominator,
  size = 'lg',
  colorClass = 'text-slate-900',
  barClass = 'bg-slate-800',
  className = '',
}) => {
  const s = SIZE_STYLES[size];
  return (
    <span
      className={`inline-flex flex-col items-center justify-center align-middle font-display tabular-nums ${s.padding} ${colorClass} ${className}`}
      aria-label={`${denominator}분의 ${numerator}`}
    >
      <span className={s.text}>{numerator}</span>
      <span className={`w-full rounded-full ${s.bar} ${barClass}`} aria-hidden="true" />
      <span className={s.text}>{denominator}</span>
    </span>
  );
};
