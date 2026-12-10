import { AlertCircle, CheckCircle2, PackageCheck } from 'lucide-react';

export default function StatsCards({ items }) {
  const totalLost = items.filter((item) => item.type === 'lost').length;
  const totalFound = items.filter((item) => item.type === 'found').length;
  const totalClaimed = items.filter((item) => item.claimed).length;

  const stats = [
    {
      label: 'Lost Items',
      value: totalLost,
      icon: AlertCircle,
      iconBg: 'bg-rose-50 text-rose-600',
      border: 'border-rose-100',
    },
    {
      label: 'Found Items',
      value: totalFound,
      icon: PackageCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      border: 'border-emerald-100',
    },
    {
      label: 'Claimed Items',
      value: totalClaimed,
      icon: CheckCircle2,
      iconBg: 'bg-indigo-50 text-indigo-600',
      border: 'border-indigo-100',
    },
  ];

  return (
    <section aria-label="Campus statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon, iconBg, border }) => (
        <div
          key={label}
          className={`flex items-center justify-between rounded-2xl border ${border} bg-white p-5 shadow-xs`}
        >
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      ))}
    </section>
  );
}
