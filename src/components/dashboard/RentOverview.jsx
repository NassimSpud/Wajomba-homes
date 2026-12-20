import { MoreVertical } from 'lucide-react';

const STATUS_STYLES = {
  blue: {
    wrapper: 'bg-blue-50/60 border-blue-100',
    dot: 'bg-blue-600',
    count: 'text-blue-600',
  },
  amber: {
    wrapper: 'bg-amber-50/60 border-amber-100',
    dot: 'bg-amber-500',
    count: 'text-amber-500',
  },
  rose: {
    wrapper: 'bg-rose-50/60 border-rose-100',
    dot: 'bg-rose-500',
    count: 'text-rose-500',
  },
};

const DEFAULT_STATUSES = [
  { label: 'Booked', sublabel: 'Active tenants', count: 0, percent: '0%', color: 'blue' },
  { label: 'Pending', sublabel: 'Under review', count: 0, percent: '0%', color: 'amber' },
  { label: 'Vacant', sublabel: 'Available now', count: 0, percent: '0%', color: 'rose' },
];

function DonutChart({ totalUnits = 0, segments = [] }) {
  const C = 2 * Math.PI * 74;

  return (
    <div className="relative w-56 h-56 mx-auto flex items-center justify-center my-2">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90 transform">
        <circle
          cx="100"
          cy="100"
          r="74"
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="18"
        />
        {segments.map((seg, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r="74"
            fill="none"
            stroke={seg.color}
            strokeWidth="18"
            strokeDasharray={`${seg.dash} ${C}`}
            strokeDashoffset={seg.offset}
            strokeLinecap="round"
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-blue-600 tracking-tight">
          {totalUnits ?? 0}
        </span>
        <span className="text-sm font-medium text-slate-400 mt-1">
          Total Units
        </span>
      </div>
    </div>
  );
}

export default function RentOverview({
  totalUnits = 0,
  statuses = DEFAULT_STATUSES,
  segments = [],
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">Rent Overview</h2>
          <button className="text-slate-400 hover:text-slate-600">
            <MoreVertical size={18} />
          </button>
        </div>

        <DonutChart totalUnits={totalUnits} segments={segments} />
      </div>

      <div className="space-y-3 mt-6">
        {statuses.map((status) => {
          const style = STATUS_STYLES[status.color];
          return (
            <div
              key={status.label}
              className={`rounded-xl p-3.5 border flex items-center justify-between ${style.wrapper}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {status.label}
                  </div>
                  <div className="text-xs text-slate-400">
                    {status.sublabel}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-base font-bold ${style.count}`}>
                  {status.count ?? 0}
                </div>
                <div className="text-xs text-slate-400">
                  {status.percent ?? '0%'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}