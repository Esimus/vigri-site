'use client';

import { Calculator, ChevronDown, Coins } from 'lucide-react';

type Props = {
  t: (key: string) => string;
};

const allocations = [
  {
    id: 'public',
    share: 30,
    color: 'bg-teal-500',
    label: 'litepaper.metrics_public_label',
    note: 'litepaper.metrics_public_note',
  },
  {
    id: 'liquidity',
    share: 30,
    color: 'bg-cyan-500',
    label: 'litepaper.metrics_liquidity_label',
    note: 'litepaper.metrics_liquidity_note',
  },
  {
    id: 'ecosystem',
    share: 15,
    color: 'bg-blue-500',
    label: 'token_model_ecosystem_label',
    note: 'token_page_ecosystem_note',
  },
  {
    id: 'founder',
    share: 10,
    color: 'bg-violet-500',
    label: 'litepaper.metrics_founder_label',
    note: 'litepaper.metrics_founder_note',
  },
  {
    id: 'partners',
    share: 10,
    color: 'bg-amber-500',
    label: 'token_model_partners_label',
    note: 'token_model_partners_note',
  },
  {
    id: 'future',
    share: 5,
    color: 'bg-slate-400',
    label: 'token_model_future_label',
    note: 'token_model_future_note',
  },
] as const;

const totalShare = allocations.reduce(
  (sum, item) => sum + item.share,
  0
);

export function TokenStats({ t }: Props) {
  return (
    <section
      id="token-parameters"
      className="min-w-0 scroll-mt-24 space-y-3"
      aria-labelledby="token-parameters-title"
    >
      <h2
        id="token-parameters-title"
        className="text-base font-semibold"
      >
        {t('litepaper.metrics_heading')}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <article className="card min-w-0 p-4">
          <div className="flex items-start gap-3">
            <Coins
              size={22}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-teal-500"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <h3 className="text-xs text-zinc-600 dark:text-zinc-400">
                {t('litepaper.metrics_total_supply_label')}
              </h3>

              <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
                10 000 000 000
              </p>

              <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                {t('token_page_total_supply_note')}
              </p>
            </div>
          </div>
        </article>

        <article className="card min-w-0 p-4">
          <div className="flex items-start gap-3">
            <Calculator
              size={22}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-teal-500"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <h3 className="text-xs text-zinc-600 dark:text-zinc-400">
                {t('litepaper.metrics_tge_price_label')}
              </h3>

              <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
                €0.0008
              </p>

              <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                {t('token_page_model_price_note')}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function TokenAllocation({ t }: Props) {
  return (
    <section
      className="card min-w-0 overflow-hidden p-0"
      aria-labelledby="token-allocation-heading"
    >
      <div className="px-4 pb-4 pt-4">
        <h2
          id="token-allocation-heading"
          className="text-base font-semibold"
        >
          {t('token_model_allocation_title')}
        </h2>

        <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
          {t('token_model_allocation_note')}
        </p>

        {/* Visual distribution */}
        <div
          className="mt-4 flex h-4 w-full overflow-hidden rounded-md"
          role="img"
          aria-label={t('token_model_allocation_title')}
        >
          {allocations.map((item) => (
            <div
              key={item.id}
              className={`${item.color} border-r border-white/60 last:border-r-0 dark:border-zinc-950/60`}
              style={{ width: `${item.share}%` }}
              title={`${t(item.label)} — ${item.share}%`}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
          <span>10 000 000 000 VIGRI</span>

          <span className="tabular-nums">
            {totalShare}%
          </span>
        </div>
      </div>

      {/* Allocation details */}
      <div className="divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-700 dark:border-zinc-700">
        {allocations.map((item) => (
          <details key={item.id} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-sm px-4 py-3 transition-colors hover:bg-zinc-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:hover:bg-white/[0.04] [&::-webkit-details-marker]:hidden">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
                aria-hidden="true"
              />

              <span className="min-w-0 flex-1 text-[13px] font-medium leading-5">
                {t(item.label)}
              </span>

              <span className="shrink-0 text-sm font-semibold tabular-nums">
                {item.share}%
              </span>

              <ChevronDown
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-2 px-4 pb-4 pl-[38px] text-xs leading-5 text-zinc-600 dark:text-zinc-300">
              {item.id === 'public' && (
                <p>
                  <strong>
                    {t('litepaper.metrics_claim_label')}:{' '}
                  </strong>
                  {t('litepaper.metrics_claim_note')}
                </p>
              )}

              <p>{t(item.note)}</p>

              {item.id === 'public' && (
                <p>{t('token_model_claim_math')}</p>
              )}
            </div>
          </details>
        ))}

        <div className="flex items-center justify-between bg-zinc-50/50 px-4 py-3 text-sm font-semibold dark:bg-white/[0.02]">
          <span>{t('token_model_total')}</span>

          <span className="tabular-nums">
            {totalShare}%
          </span>
        </div>
      </div>
    </section>
  );
}

// Compatibility with the original default export.
export default function TokenParameters({ t }: Props) {
  return (
    <div className="space-y-5">
      <TokenStats t={t} />
      <TokenAllocation t={t} />
    </div>
  );
}