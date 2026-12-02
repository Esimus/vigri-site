'use client';

import { useState, type ReactNode } from 'react';

type ExplainerItem = {
  key: string;
  title: string;
  body: string;
};

type Props = {
  title: string;
  collapseLabel: string;
  items: ExplainerItem[];
  renderBody: (body: string) => ReactNode;
};

// Small, monochrome icons without external dependencies.
function DetailIcon({ itemKey }: { itemKey: string }) {
  const kind = itemKey.includes('buy')
    ? 'buy'
    : itemKey.match(/\.d(\d+)$/)?.[1] ?? 'default';

  const icons: Record<string, ReactNode> = {
    buy: (
      <>
        <rect x="3" y="6" width="18" height="15" rx="2" />
        <path d="M3 10h18M7 3h10" />
      </>
    ),
    '0': (
      <>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    '1': (
      <>
        <rect x="5" y="3" width="12" height="15" rx="1.5" />
        <path d="M8 21h10a2 2 0 0 0 2-2V7" />
      </>
    ),
    '2': (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15 8.5H11a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v12" />
      </>
    ),
    '3': (
      <>
        <path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7Z" />
        <path d="M12 7v11" strokeDasharray="2 2" />
      </>
    ),
    '4': (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="8" cy="10" r="1" />
        <circle cx="12" cy="7" r="1" />
        <circle cx="16" cy="10" r="1" />
        <path d="M12 17a2.5 2.5 0 0 0 2.5-2.5c0-1.5-1-2-2.5-2" />
      </>
    ),
    '5': (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <circle cx="10" cy="9" r="2" />
        <path d="M7 16h10M14 8h3M14 11h3" />
      </>
    ),
    '6': (
      <path d="M9 3h6v4a2 2 0 1 0 4 0V7h2v6h-4a2 2 0 1 0 0 4h4v4h-7v-4a2 2 0 1 0-4 0v4H3v-7h4a2 2 0 1 0 0-4H3V3h6Z" />
    ),
    '7': (
      <>
        <circle cx="8" cy="15" r="5" />
        <path d="m12 11 8-8 2 2-3 3 2 2-3 3-2-2" />
      </>
    ),
    '8': (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    '9': (
      <>
        <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
      </>
    ),
    default: <circle cx="12" cy="12" r="9" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px] shrink-0"
      aria-hidden="true"
    >
      {icons[kind] ?? icons.default}
    </svg>
  );
}

function compactTitle(title: string) {
  // Hide explanatory subtitles in tiles, but keep the full title in the panel.
  return title.split(/\s+[—–]\s+/)[0];
}

export default function NftExplainersGrid({
  title,
  collapseLabel,
  items,
  renderBody,
}: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  function renderRows(columns: 1 | 2 | 3) {
    const rows: ReactNode[] = [];

    for (let start = 0; start < items.length; start += columns) {
      const row = items.slice(start, start + columns);
      const selected = row.find((item) => item.key === expanded);
      const selectedIndex = selected
        ? items.findIndex((item) => item.key === selected.key)
        : -1;

      rows.push(
        <div key={start} className="space-y-2">
          <div
            className={`grid gap-2 ${
              columns === 3
                ? 'grid-cols-3'
                : columns === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1'
            }`}
          >
            {row.map((item, index) => {
              const isOpen = expanded === item.key;
              const panelId = `nft-explainer-${columns}-${start + index}`;

              return (
                <button
                  key={item.key}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() => setExpanded(isOpen ? null : item.key)}
                  className={
                    'group flex min-h-[64px] w-full items-center gap-2.5 ' +
                    'rounded-lg border px-3 py-2.5 text-left ' +
                    'transition-colors duration-150 ' +
                    'focus-visible:outline-none focus-visible:ring-2 ' +
                    'focus-visible:ring-teal-500/60 ' +
                    (isOpen
                      ? 'border-teal-500/60 bg-teal-50/80 dark:bg-teal-400/10 '
                      : 'border-zinc-200 bg-white/70 hover:border-teal-500/40 ' +
                        'hover:bg-zinc-50 dark:border-white/10 ' +
                        'dark:bg-white/[0.03] dark:hover:bg-white/[0.07]')
                  }
                >
                  <span
                    className={
                      'flex h-8 w-8 shrink-0 items-center justify-center ' +
                      'rounded-md bg-zinc-100 dark:bg-white/[0.07] ' +
                      (isOpen
                        ? 'text-teal-600 dark:text-teal-300'
                        : 'text-zinc-500 dark:text-zinc-400')
                    }
                  >
                    <DetailIcon itemKey={item.key} />
                  </span>

                  <span className="min-w-0 flex-1 text-[12px] font-medium leading-[17px] sm:text-[13px]">
                    {compactTitle(item.title)}
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={
                      'h-4 w-4 shrink-0 text-zinc-400 transition-transform ' +
                      (isOpen ? 'rotate-180 text-teal-500' : '')
                    }
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              );
            })}
          </div>

          {selected && (
            <section
              id={`nft-explainer-${columns}-${selectedIndex}`}
              aria-label={selected.title}
              className="w-full rounded-lg border border-teal-500/30 bg-white/80 p-4 dark:bg-white/[0.035]"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-teal-600 dark:text-teal-300">
                    <DetailIcon itemKey={selected.key} />
                  </span>
                  <h3 className="text-[13px] font-semibold leading-5">
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  className="shrink-0 rounded px-2 py-1 text-xs opacity-70 hover:opacity-100"
                  onClick={() => setExpanded(null)}
                >
                  {collapseLabel}
                </button>
              </div>

              <div className="text-[13px] leading-6 opacity-85">
                {renderBody(selected.body)}
              </div>
            </section>
          )}
        </div>
      );
    }

    return <div className="space-y-2">{rows}</div>;
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        <span className="text-xs opacity-50">{items.length}</span>
      </div>

      <div className="sm:hidden">{renderRows(1)}</div>
      <div className="hidden sm:block lg:hidden">{renderRows(2)}</div>
      <div className="hidden lg:block">{renderRows(3)}</div>
    </section>
  );
}