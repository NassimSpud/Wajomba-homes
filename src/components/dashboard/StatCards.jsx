import {
  DollarSign,
  Building2,
  Wrench,
  Calendar,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

const DEFAULT_CARDS = [
  {
    id: 'total-payment',
    title: 'Total Payment',
    value: '—',
    subtitle: '',
    trend: '',
    icon: DollarSign,
    variant: 'blue',
  },
  {
    id: 'monthly-rent',
    title: 'Monthly Rent',
    value: '—',
    subtitle: '',
    trend: '',
    trendColor: 'emerald',
    icon: Building2,
    iconBg: 'bg-emerald-50 text-emerald-500',
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    value: '—',
    subtitle: '',
    trend: '',
    trendColor: 'red',
    icon: Wrench,
    iconBg: 'bg-amber-50 text-amber-500',
  },
  {
    id: 'amount-due',
    title: 'Amount Due',
    value: '—',
    subtitle: '',
    icon: Calendar,
    iconBg: 'bg-rose-50 text-rose-500',
  },
];

export default function StatCards({ cards = DEFAULT_CARDS }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        const isBlue = card.variant === 'blue';

        return (
          <div
            key={card.id}
            className={`rounded-2xl p-5 ${
              isBlue
                ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/25'
                : 'bg-white border border-slate-100 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isBlue ? 'bg-white/15 text-white' : card.iconBg
                }`}
              >
                <Icon size={20} />
              </div>

              {card.trend ? (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    isBlue
                      ? 'text-blue-100'
                      : card.trendColor === 'emerald'
                      ? 'text-emerald-600'
                      : 'text-red-500'
                  }`}
                >
                  <ArrowUpRight size={14} /> {card.trend}
                </span>
              ) : card.id === 'amount-due' ? (
                <Clock size={16} className="text-amber-500" />
              ) : null}
            </div>

            <div
              className={`text-sm font-medium ${
                isBlue ? 'text-blue-100' : 'text-slate-500'
              }`}
            >
              {card.title}
            </div>
            <div
              className={`text-3xl font-bold mt-1 tracking-tight ${
                isBlue ? 'text-white' : 'text-slate-900'
              }`}
            >
              {card.value || '—'}
            </div>
            <div
              className={`text-xs mt-2 min-h-[16px] ${
                isBlue ? 'text-blue-200' : 'text-slate-400'
              }`}
            >
              {card.subtitle}
            </div>
          </div>
        );
      })}
    </div>
  );
}