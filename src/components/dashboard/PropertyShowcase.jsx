import { ChevronLeft, ChevronRight } from 'lucide-react';

const FINANCIAL_STYLES = {
  blue: 'bg-blue-50/70 border-blue-100 text-blue-600',
  rose: 'bg-rose-50/70 border-rose-100 text-rose-600',
  emerald: 'bg-emerald-50/70 border-emerald-100 text-emerald-600',
  amber: 'bg-amber-50/70 border-amber-100 text-amber-600',
};

const FINANCIAL_VALUE_STYLES = {
  blue: 'text-blue-700',
  rose: 'text-rose-700',
  emerald: 'text-emerald-700',
  amber: 'text-amber-700',
};

const DEFAULT_PROPERTY = {
  code: '—',
  name: 'Property name',
  address: '',
  price: '—',
  period: 'per month',
  image:
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
  financials: [
    { label: 'Rent', value: '—', color: 'blue' },
    { label: 'Due', value: '—', color: 'rose' },
    { label: 'Total Pay', value: '—', color: 'emerald' },
    { label: 'Maintenance', value: '—', color: 'amber' },
  ],
  tenants: [],
};

export default function PropertyShowcase({ property = DEFAULT_PROPERTY }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Image */}
      <div className="relative h-64 md:h-72 w-full overflow-hidden bg-slate-100">
        {property.image ? (
          <img
            src={property.image}
            alt={property.name || 'Property'}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-slate-400">
            No image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 bg-white px-3 py-1.5 rounded-lg text-xs font-bold text-blue-600 shadow-sm">
          {property.code || '—'}
        </div>

        <button
          aria-label="Previous property"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white/95 hover:bg-white flex items-center justify-center text-slate-700 shadow-md transition"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          aria-label="Next property"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white/95 hover:bg-white flex items-center justify-center text-slate-700 shadow-md transition"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-white rounded-full shadow" />
      </div>

      {/* Details */}
      <div className="p-6 space-y-5 flex-1 flex flex-col">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {property.name || 'Property name'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {property.address || '—'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">
              {property.price || '—'}
            </div>
            <div className="text-xs text-slate-400">{property.period}</div>
          </div>
        </div>

        {/* Financial summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {property.financials.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl p-3.5 border ${FINANCIAL_STYLES[item.color]}`}
            >
              <div className="text-xs font-medium">{item.label}</div>
              <div
                className={`text-base font-bold mt-1 ${
                  FINANCIAL_VALUE_STYLES[item.color]
                }`}
              >
                {item.value || '—'}
              </div>
            </div>
          ))}
        </div>

        {/* Current Tenants */}
        <div className="pt-1 mt-auto">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Current Tenants
          </h3>

          {property.tenants.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
              No tenants yet
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {property.tenants.map((tenant, idx) => (
                <div
                  key={tenant.id ?? idx}
                  className="bg-white border border-slate-100 rounded-xl p-4 flex flex-col items-center text-center hover:border-blue-200 hover:shadow-sm transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm shadow-blue-500/25 mb-2.5">
                    {tenant.initials || '—'}
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {tenant.unit || '—'}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {tenant.floor || '—'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}