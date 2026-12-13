'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Braces,
  Calculator,
  Check,
  CircleCheck,
  CircleMinus,
  Clock3,
  Coins,
  Copy,
  ExternalLink,
  FileText,
} from 'lucide-react';

import PublicHeader from '@/components/layout/PublicHeader';
import { TokenAllocation } from '@/components/TokenParameters';
import { useI18n } from '@/hooks/useI18n';
import {
  CONFIG,
  clusterLabel,
  explorerQS,
} from '@/lib/config';

const references = [
  {
    id: 'mint',
    label: 'token_page_mint',
    value: CONFIG.CONTRACT_ADDRESS,
    href:
      'https://solscan.io/token/' +
      CONFIG.CONTRACT_ADDRESS +
      explorerQS,
  },
  {
    id: 'program',
    label: 'token_page_program',
    value: CONFIG.PROGRAM_ID,
    href:
      'https://explorer.solana.com/address/' +
      CONFIG.PROGRAM_ID +
      explorerQS,
  },
  {
    id: 'metadata',
    label: 'token_page_metadata',
    value: CONFIG.ARWEAVE_URI,
    href: CONFIG.ARWEAVE_URI,
  },
];

function compactAddress(value: string) {
  if (value.length <= 30) return value;
  return `${value.slice(0, 13)}…${value.slice(-9)}`;
}

export default function TokenPage() {
  const { t, lang } = useI18n();

  const [feedback, setFeedback] = useState<{
    id: string;
    label: string;
    ok: boolean;
  } | null>(null);

  useEffect(() => {
    if (!feedback) return;

    const timer = window.setTimeout(
      () => setFeedback(null),
      3000
    );

    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy(
    value: string,
    label: string,
    id: string
  ) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback({ id, label, ok: true });
    } catch {
      setFeedback({ id, label, ok: false });
    }
  }

  const statusLabels =
    lang === 'ru'
      ? {
          issued: '10 млрд VIGRI выпущено',
          planned: 'Интеграция с приложением планируется',
          pending: 'Заморозка и вестинг не реализованы',
        }
      : lang === 'et'
        ? {
            issued: '10 miljardit VIGRI tokenit on väljastatud',
            planned: 'Rakendusega integreerimine on plaanis',
            pending: 'Lukustamine ja vesting pole rakendatud',
          }
        : {
            issued: '10 billion VIGRI issued',
            planned: 'App integration planned',
            pending: 'Lockup and vesting not implemented',
          };

  const stages = [
    {
      id: 'issued',
      Icon: CircleCheck,
      text: statusLabels.issued,
      color: 'text-teal-500',
    },
    {
      id: 'planned',
      Icon: Clock3,
      text: statusLabels.planned,
      color: 'text-sky-500',
    },
    {
      id: 'pending',
      Icon: CircleMinus,
      text: statusLabels.pending,
      color: 'text-zinc-400',
    },
  ];

  return (
    <>
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl space-y-4 px-4 py-5">
        <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">

          {/* Left: page introduction */}
          <header className="min-w-0 lg:col-start-1 lg:row-start-1">
            <h1 className="pl-12 text-2xl font-semibold tracking-tight lg:pl-0">
              {t('token_page_title')}
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {t('token_page_intro')}
            </p>
          </header>

          {/* Right: current status */}
          <section
            className="card min-w-0 p-4 lg:col-start-2 lg:row-start-1"
            aria-labelledby="token-status-heading"
          >
            <h2
              id="token-status-heading"
              className="text-sm font-semibold"
            >
              {t('token_page_status_title')}
            </h2>

            <ul className="mt-3 space-y-2">
              {stages.map(({ id, Icon, text, color }) => (
                <li
                  key={id}
                  className="flex items-start gap-2.5 text-[13px] leading-5 text-zinc-700 dark:text-zinc-300"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    className={`mt-0.5 shrink-0 ${color}`}
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Left: large allocation card */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <TokenAllocation t={t} />
          </div>

          {/* Right: compact information column */}
          <div className="min-w-0 space-y-3 lg:col-start-2 lg:row-start-2">

            {/* Economic indicators */}
            <section
              className="space-y-2"
              aria-labelledby="token-economics-heading"
            >
              <h2
                id="token-economics-heading"
                className="text-sm font-semibold"
              >
                {t('litepaper.metrics_heading')}
              </h2>

              {/* Total supply */}
              <article className="card min-w-0 p-3">
                <div className="flex items-start gap-3">
                  <Coins
                    size={20}
                    strokeWidth={1.75}
                    className="mt-1 shrink-0 text-teal-500"
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      {t('litepaper.metrics_total_supply_label')}
                    </p>

                    <p className="mt-0.5 text-xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
                      10 000 000 000
                    </p>

                    <p className="mt-0.5 text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">
                      {t('litepaper.metrics_total_supply_note')}
                    </p>
                  </div>
                </div>
              </article>

              {/* Model price */}
              <article className="card min-w-0 p-3">
                <div className="flex items-start gap-3">
                  <Calculator
                    size={20}
                    strokeWidth={1.75}
                    className="mt-1 shrink-0 text-teal-500"
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      {t('litepaper.metrics_tge_price_label')}
                    </p>

                    <p className="mt-0.5 text-xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
                      €0.0008
                    </p>

                    <p className="mt-0.5 text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">
                      {t('litepaper.metrics_tge_price_note')}
                    </p>
                  </div>
                </div>
              </article>
            </section>

            {/* Technical information */}
            <section
              className="card min-w-0 overflow-hidden p-0"
              aria-labelledby="token-details-heading"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <h2
                  id="token-details-heading"
                  className="text-sm font-semibold"
                >
                  {t('token_page_details_title')}
                </h2>

                <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                  {t('tokenomics_network')}: Solana · {clusterLabel}
                </span>
              </div>

              <dl className="divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-700 dark:border-zinc-700">
                {references.map((item) => {
                  const copied =
                    feedback?.id === item.id && feedback.ok;

                  const copyTitle =
                    `${t('token_page_copy')}: ${t(item.label)}`;

                  const openTitle =
                    `${t('token_page_open')}: ${t(item.label)}`;

                  return (
                    <div
                      key={item.id}
                      className="flex min-w-0 items-center gap-2 px-4 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <dt className="text-[11px] font-medium">
                          {t(item.label)}
                        </dt>

                        <dd className="mt-1 min-w-0">
                          <code
                            title={item.value}
                            className="block truncate font-mono text-[10px] leading-4 text-zinc-600 dark:text-zinc-300"
                          >
                            {compactAddress(item.value)}
                          </code>
                        </dd>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          title={copyTitle}
                          aria-label={copyTitle}
                          onClick={() =>
                            void copy(
                              item.value,
                              item.label,
                              item.id
                            )
                          }
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                            copied
                              ? 'border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-300'
                              : 'border-zinc-200 text-zinc-500 hover:border-teal-500/40 hover:bg-teal-500/10 hover:text-teal-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-teal-300'
                          }`}
                        >
                          {copied ? (
                            <Check
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={openTitle}
                          aria-label={openTitle}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:border-teal-500/40 hover:bg-teal-500/10 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-teal-300"
                        >
                          <ExternalLink
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <p
                role="status"
                aria-live="polite"
                className="min-h-6 px-4 py-1 text-[11px] leading-4 text-zinc-600 dark:text-zinc-300"
              >
                {feedback
                  ? `${t(feedback.label)}: ${t(
                      feedback.ok
                        ? 'token_page_copied'
                        : 'token_page_copy_error'
                    )}`
                  : ''}
              </p>
            </section>
          </div>
        </div>

        {/* Documentation */}
        <nav
          aria-label={t('token_page_docs')}
          className="flex flex-wrap items-center gap-2"
        >
          <Link
            href="/litepaper"
            className="btn btn-outline inline-flex items-center gap-2 px-3 py-1.5 text-[13px]"
          >
            <BookOpen
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {t('read_litepaper')}
          </Link>

          <Link
            href="/docs"
            className="btn btn-outline inline-flex items-center gap-2 px-3 py-1.5 text-[13px]"
          >
            <FileText
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {t('token_page_docs')}
          </Link>

          <a
            href="/tokenlist.json"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline inline-flex items-center gap-2 px-3 py-1.5 text-[13px]"
          >
            <Braces
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {t('footer_token_json')}
          </a>
        </nav>
      </main>
    </>
  );
}