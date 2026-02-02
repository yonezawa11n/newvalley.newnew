type BarItem = {
  label: string;
  value: number;
  colorClass?: string;
};

type BarChartProps = {
  items: BarItem[];
  ariaLabel: string;
};

export default function BarChart({ items, ariaLabel }: BarChartProps) {
  return (
    <div className="space-y-4" role="img" aria-label={ariaLabel}>
      {items.map((item) => (
        <div key={item.label} className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{item.label}</span>
            <span>{item.value}%</span>
          </div>
          <div className="h-2 rounded-md bg-slate-200">
            <div
              className={`h-2 rounded-md ${item.colorClass ?? "bg-sage-600"}`}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
