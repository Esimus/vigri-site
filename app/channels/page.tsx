'use client';

import { useI18n } from '@/hooks/useI18n';
import { CONFIG } from '@/lib/config';
import PublicHeader from '@/components/layout/PublicHeader';

import {
  ExternalLink,
  Globe2,
  Megaphone,
  Send,
  MessagesSquare,
  UsersRound,
  Images,
  ShieldCheck,
} from 'lucide-react';

const SITE_URL = 'https://vigri.ee';
const LU_TELEGRAM_URL = 'https://t.me/LumirosEcosystem';
const TENSOR_URL =
  'https://www.tensor.trade/trade/vigri_presale_collection';

const channels = [
  {
    id: 'x',
    titleKey: 'channels_x_title',
    descriptionKey: 'channels_x_desc',
    href: CONFIG.X_URL,
    icon: Megaphone,
  },
  {
    id: 'telegram-vigri',
    titleKey: 'channels_vigri_telegram_title',
    descriptionKey: 'channels_vigri_telegram_desc',
    href: CONFIG.TELEGRAM_URL,
    icon: Send,
  },
  {
    id: 'discord',
    titleKey: 'channels_discord_title',
    descriptionKey: 'channels_discord_desc',
    href: CONFIG.DISCORD_URL,
    icon: MessagesSquare,
  },
  {
    id: 'telegram-lumiros',
    titleKey: 'channels_lumiros_telegram_title',
    descriptionKey: 'channels_lumiros_telegram_desc',
    href: LU_TELEGRAM_URL,
    icon: UsersRound,
  },
  {
    id: 'marketplaces',
    titleKey: 'channels_marketplaces_title',
    descriptionKey: 'channels_marketplaces_desc',
    href: TENSOR_URL,
    icon: Images,
  },
] as const;

export default function ChannelsPage() {
  const { t } = useI18n();

  return (
    <>
      <PublicHeader />

      <main className="page-bg" style={{ minHeight: 'auto' }}>
        <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-6 lg:py-8">

          {/* Page header */}
          <header className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {t('channels_badge')}
            </p>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {t('channels_title')}
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {t('channels_intro')}
            </p>
          </header>

          {/* Primary official website */}
          <section aria-label={t('channels_website_title')}>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex min-w-0 items-start gap-4 border-teal-500/30 bg-gradient-to-r from-teal-500/[0.07] to-transparent p-4 transition-colors hover:border-teal-500/60 sm:items-center"
            >
              <Globe2
                size={28}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-300 sm:mt-0"
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {t('channels_website_title')}
                </h2>

                <p className="mt-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                  {t('channels_website_desc')}
                </p>

                <p className="mt-2 break-all text-[13px] font-medium text-teal-700 underline decoration-teal-500/40 underline-offset-2 dark:text-teal-300">
                  {SITE_URL}
                </p>
              </div>

              <ExternalLink
                size={18}
                strokeWidth={1.75}
                className="shrink-0 text-zinc-500 transition-colors group-hover:text-teal-600 dark:group-hover:text-teal-300"
                aria-hidden="true"
              />
            </a>
          </section>

          {/* Official channels and marketplaces */}
          <section
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
            aria-label={t('channels_title')}
          >
            {channels.map((channel, index) => {
              const Icon = channel.icon;

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card group flex min-w-0 flex-col gap-2 p-4 transition-colors hover:border-teal-500/50 ${
                    index < 3
                      ? 'lg:col-span-2'
                      : 'lg:col-span-3'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      size={22}
                      strokeWidth={1.75}
                      className="text-zinc-600 transition-colors group-hover:text-teal-600 dark:text-zinc-300 dark:group-hover:text-teal-300"
                      aria-hidden="true"
                    />

                    <ExternalLink
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-zinc-400 transition-colors group-hover:text-teal-600 dark:text-zinc-500 dark:group-hover:text-teal-300"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {t(channel.titleKey)}
                  </h2>

                  <p className="min-w-0 flex-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                    {t(channel.descriptionKey)}
                  </p>

                  <p className="min-w-0 break-all pt-1 text-xs font-medium text-teal-700 underline decoration-teal-500/30 underline-offset-2 dark:text-teal-300">
                    {channel.href}
                  </p>
                </a>
              );
            })}
          </section>

          {/* Additional platforms — preserved from original */}
          <aside className="flex min-w-0 items-start gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <ShieldCheck
              size={20}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-300"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <h2 className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
                {t('channels_other_title')}
              </h2>

              <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                {t('channels_other_desc')}
              </p>
            </div>
          </aside>

        </div>
      </main>
    </>
  );
}