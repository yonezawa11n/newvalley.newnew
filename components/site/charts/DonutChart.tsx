type DonutSegment = {
  value: number;
  colorClass: string;
};

type DonutChartProps = {
  segments: DonutSegment[];
  centerText?: string;
  ariaLabel: string;
};

export default function DonutChart({
  segments,
  centerText,
  ariaLabel,
}: DonutChartProps) {
  const size = 160;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="relative w-40 h-40">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={ariaLabel}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="fill-none stroke-slate-200"
        />
        {segments.map((segment, index) => {
          const length = (segment.value / 100) * circumference;
          const dasharray = `${length} ${circumference - length}`;
          const dashoffset = circumference * (offset / 100);
          offset += segment.value;

          return (
            <circle
              key={`${segment.colorClass}-${index}`}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={dasharray}
              strokeDashoffset={dashoffset}
              className={`fill-none ${segment.colorClass}`}
            />
          );
        })}
      </svg>
      {centerText && (
        <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-700">
          {centerText}
        </div>
      )}
    </div>
  );
}
