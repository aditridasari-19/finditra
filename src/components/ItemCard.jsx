import { Calendar, CheckCircle2, Mail, MapPin, Tag } from 'lucide-react';

export default function ItemCard({ item, onMarkClaimed }) {
  const isLost = item.type === 'lost';

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-shadow hover:shadow-md ${
        item.claimed ? 'border-slate-200 opacity-85' : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isLost
                ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
            }`}
          >
            {isLost ? 'Lost' : 'Found'}
          </span>

          {item.claimed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Claimed
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base font-semibold text-slate-900">
          {item.name}
        </h3>

        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {item.description}
        </p>

        <dl className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Tag className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <dt className="sr-only">Category</dt>
            <dd>{item.category}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <dt className="sr-only">Location</dt>
            <dd className="truncate">{item.location}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <dt className="sr-only">Date</dt>
            <dd>{item.date}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <dt className="sr-only">Contact</dt>
            <dd className="truncate font-medium text-slate-700">{item.contact}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 pt-2">
        {item.claimed ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500"
          >
            <CheckCircle2 className="h-4 w-4" />
            Item Claimed
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onMarkClaimed(item.id)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <CheckCircle2 className="h-4 w-4" />
            Mark as Claimed
          </button>
        )}
      </div>
    </article>
  );
}
