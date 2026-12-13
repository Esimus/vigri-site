'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useI18n } from '@/hooks/useI18n';
import PublicHeader from '@/components/layout/PublicHeader';
import {
  AmbassadorForm,
  ClubGiftForm,
  ClubPilotForm,
} from '@/components/forms/IntakeForms';

type ClubCategory = 'sport' | 'dance' | 'music' | 'art';

type Club = {
  id: string;
  name: string;
  slug: string | null;
  category: ClubCategory | null;
  city?: string | null;
  country?: string | null;
  website?: string | null;
  instagram?: string | null;
  email?: string | null;
  quote: string | null;
  quoteRu: string | null;
  quoteEn: string | null;
  quoteEt: string | null;
  logoUrl?: string | null;
  logoAlt?: string | null;
  pilotPhotoUrl?: string | null;
  pilotPhotoAlt?: string | null;
  pilotPhotoCaption?: string | null;
  pilotBadge?: string | null;
  pilotSinceMonth?: string | null;
  verifiedInPerson?: boolean;
  nftCount?: number;
  vigriAllocation?: number;
};

type Ambassador = {
  name: string;
  location?: string;
  social?: string;
  quote: string;
};

type PilotClubsApiResponse =
  | { ok: true; items: Club[] }
  | { ok: false; error?: string };

const AMBASSADORS: Ambassador[] = [];

type Tab = 'pilot' | 'clubs' | 'ambassadors';

function normalizeTab(v: string | null): Tab {
  if (v === 'pilot' || v === 'ambassadors') return v;
  return 'clubs';
}

export default function ClubsPage() {
  const { t, lang } = useI18n();
  const router = useRouter();
  const sp = useSearchParams();

  const tab = normalizeTab(sp.get('tab'));

  type CategoryFilter = 'all' | ClubCategory;

  const [clubFilter, setClubFilter] = useState<CategoryFilter>('all');
  const [pilotClubs, setPilotClubs] = useState<Club[]>([]);
  const [pilotClubsLoading, setPilotClubsLoading] = useState(false);

  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isAmbApplyOpen, setIsAmbApplyOpen] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  const [applyFormKey, setApplyFormKey] = useState(0);
  const [ambFormKey, setAmbFormKey] = useState(0);
  const ambFormRef = useRef<HTMLDivElement | null>(null);

  const safeT = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const badge =
    tab === 'pilot'
      ? t('clubs_tab_pilot')
      : tab === 'clubs'
        ? t('clubs_tab_clubs')
        : t('clubs_tab_ambassadors');

  const supportLabel =
    lang === 'ru'
      ? 'Поддержи любимый клуб'
      : lang === 'et'
        ? 'Toeta oma lemmikklubi'
        : 'Support your favourite club';

  const supportDetailsLabel =
    lang === 'ru'
      ? 'Как это работает'
      : lang === 'et'
        ? 'Kuidas see toimib?'
        : 'How it works';

  const ambassadorActionLabel =
    lang === 'ru'
      ? 'Стать амбассадором'
      : lang === 'et'
        ? 'Hakka saadikuks'
        : 'Become an ambassador';

  const ambassadorModalTitle =
    lang === 'ru'
      ? 'Заявка амбассадора VIGRI'
      : lang === 'et'
        ? 'VIGRI saadiku avaldus'
        : 'VIGRI ambassador application';

  const ambassadorModalIntro =
    lang === 'ru'
      ? 'Расскажи о себе и о том, как ты хотел бы помогать клубам.'
      : lang === 'et'
        ? 'Räägi endast ja sellest, kuidas soovid klubisid aidata.'
        : 'Tell us about yourself and how you would like to help clubs.';

  const ambassadorCardTitles =
    lang === 'ru'
      ? [
          'Находить клубы',
          'Помогать подключиться',
          'Представлять VIGRI',
        ]
      : lang === 'et'
        ? [
            'Leia klubisid',
            'Aita liituda',
            'Esinda VIGRIt',
          ]
        : [
            'Find clubs',
            'Help clubs join',
            'Represent VIGRI',
          ];

  function pushWithTab(next: Tab) {
    const params = new URLSearchParams(sp.toString());
    params.set('tab', next);

    const qs = params.toString();

    router.push(`/clubs${qs ? `?${qs}` : ''}`, {
      scroll: false,
    });
  }

  useEffect(() => {
    if (isAmbApplyOpen) {
      ambFormRef.current?.focus();
    }
  }, [isAmbApplyOpen]);

  useEffect(() => {
    let cancelled = false;

    async function loadPilotClubs() {
      setPilotClubsLoading(true);

      try {
        const res = await fetch('/api/pilot-clubs?limit=100', {
          cache: 'no-store',
        });

        const json = (await res.json()) as PilotClubsApiResponse;

        if (!cancelled) {
          setPilotClubs(json.ok ? json.items : []);
        }
      } catch {
        if (!cancelled) {
          setPilotClubs([]);
        }
      } finally {
        if (!cancelled) {
          setPilotClubsLoading(false);
        }
      }
    }

    loadPilotClubs();

    return () => {
      cancelled = true;
    };
  }, []);

  const clubFilters: Array<{
    value: CategoryFilter;
    label: string;
  }> = [
    { value: 'all', label: t('clubs_filter_all') },
    { value: 'sport', label: t('clubs_filter_sport') },
    { value: 'dance', label: t('clubs_filter_dance') },
    { value: 'music', label: t('clubs_filter_music') },
    { value: 'art', label: t('clubs_filter_art') },
  ];

  const visibleClubs =
    clubFilter === 'all'
      ? pilotClubs
      : pilotClubs.filter((club) => club.category === clubFilter);

  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <PublicHeader />

        <main
          className="page-bg flex-1"
          style={{ minHeight: 'auto' }}
        >
          <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">

            {/* Page header */}
            <header className="w-full">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                {badge}
              </p>

              <h1 className="mt-2 text-xl leading-9 font-semibold tracking-tight text-zinc-900 lg:text-2xl">
                {t('clubs_title')}
              </h1>

              <p className="mt-3 max-w-2xl text-sm text-zinc-600">
                {tab === 'ambassadors'
                  ? t('amb_intro')
                  : t('clubs_intro')}
              </p>

              {/* Navigation and contextual actions */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3">
                <button
                  type="button"
                  className={
                    tab === 'clubs'
                      ? 'btn btn-primary'
                      : 'btn btn-outline'
                  }
                  onClick={() => pushWithTab('clubs')}
                >
                  {t('clubs_cta_view_pilots')}
                </button>

                <button
                  type="button"
                  className={
                    tab === 'pilot'
                      ? 'btn btn-primary'
                      : 'btn btn-outline'
                  }
                  onClick={() => pushWithTab('pilot')}
                >
                  {t('clubs_tab_pilot')}
                </button>

                <button
                  type="button"
                  className={
                    tab === 'ambassadors'
                      ? 'btn btn-primary'
                      : 'btn btn-outline'
                  }
                  onClick={() => pushWithTab('ambassadors')}
                >
                  {t('clubs_cta_ambassadors')}
                </button>

                {/* Club support */}
                {tab === 'clubs' && (
                  <button
                    type="button"
                    onClick={() => setIsGiftOpen(true)}
                    aria-haspopup="dialog"
                    className="ml-auto inline-flex shrink-0 items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2.5 text-sm font-medium text-teal-700 transition hover:border-teal-500/60 hover:bg-teal-500/15 dark:text-teal-200"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5 shrink-0"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                    </svg>
                    <span>{supportLabel}</span>
                  </button>
                )}

                {/* Pilot application */}
                {tab === 'pilot' && (
                  <button
                    type="button"
                    onClick={() => setIsApplyOpen(true)}
                    aria-haspopup="dialog"
                    className="ml-auto inline-flex shrink-0 items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2.5 text-sm font-medium text-teal-700 transition hover:border-teal-500/60 hover:bg-teal-500/15 dark:text-teal-200"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5 shrink-0"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                    <span>{t('clubs_apply_title')}</span>
                  </button>
                )}

                {/* Ambassador application */}
                {tab === 'ambassadors' && (
                  <button
                    type="button"
                    onClick={() => setIsAmbApplyOpen(true)}
                    aria-haspopup="dialog"
                    className="ml-auto inline-flex shrink-0 items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2.5 text-sm font-medium text-teal-700 transition hover:border-teal-500/60 hover:bg-teal-500/15 dark:text-teal-200"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5 shrink-0"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19" />
                      <path d="M18 9v8M14 13h8" />
                    </svg>
                    <span>{ambassadorActionLabel}</span>
                  </button>
                )}
              </div>
            </header>

            {/* TAB: Pilot */}
            {tab === 'pilot' && (
              <section className="w-full space-y-4">
                <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <article className="card h-full p-4">
                    <h2 className="text-sm font-semibold text-zinc-800">
                      {t('clubs_about_platform_title')}
                    </h2>
                    <p className="mt-2 text-[13px] leading-5 text-zinc-600">
                      {t('clubs_about_platform_body')}
                    </p>
                  </article>

                  <article className="card h-full p-4">
                    <h2 className="text-sm font-semibold text-zinc-800">
                      {t('clubs_about_pilot_title')}
                    </h2>
                    <p className="mt-2 text-[13px] leading-5 text-zinc-600">
                      {t('clubs_about_pilot_body')}
                    </p>
                  </article>

                  <article className="card h-full p-4">
                    <h2 className="text-sm font-semibold text-zinc-800">
                      {t('clubs_next_title')}
                    </h2>
                    <ul className="mt-2 space-y-2 text-[13px] leading-5 text-zinc-600">
                      <li>• {t('clubs_next_1')}</li>
                      <li>• {t('clubs_next_2')}</li>
                      <li>• {t('clubs_next_3')}</li>
                    </ul>
                  </article>
                </div>
              </section>
            )}

            {/* TAB: Clubs */}
            {tab === 'clubs' && (
              <section className="w-full space-y-4">
                <h2 className="text-sm font-semibold text-zinc-800">
                  {t('clubs_pilot_title')}
                </h2>

                <div className="flex flex-wrap gap-2">
                  {clubFilters.map((filter) => (
                    <button
                      key={filter.value}
                      type="button"
                      className={
                        clubFilter === filter.value
                          ? 'btn btn-primary'
                          : 'btn btn-outline'
                      }
                      onClick={() => setClubFilter(filter.value)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                {pilotClubsLoading ? (
                  <article className="card p-4 sm:p-5">
                    <p className="text-sm text-zinc-600">
                      Loading…
                    </p>
                  </article>
                ) : pilotClubs.length === 0 ? (
                  <article className="card p-4 sm:p-5">
                    <p className="text-sm text-zinc-600">
                      {t('clubs_pilot_empty')}
                    </p>
                  </article>
                ) : visibleClubs.length === 0 ? (
                  <article className="card p-4 sm:p-5">
                    <p className="text-sm text-zinc-600">
                      {t('clubs_filter_empty')}
                    </p>
                  </article>
                ) : (
                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                    {visibleClubs.map((club) => (
                      <ClubCard
                        key={club.id}
                        club={club}
                        safeT={safeT}
                        lang={lang}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB: Ambassadors */}
            {tab === 'ambassadors' && (
              <section className="w-full space-y-4">
                <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">

                  {/* Find clubs */}
                  <article className="card h-full p-4">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m15.4 15.4 5 5" />
                      </svg>
                    </div>

                    <h2 className="text-sm font-semibold text-zinc-800">
                      {ambassadorCardTitles[0]}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600">
                      {t('amb_task_1')}
                    </p>
                  </article>

                  {/* Help clubs join */}
                  <article className="card h-full p-4">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 13.5 9.5 19 20 8.5" />
                        <path d="M5 5h14" />
                      </svg>
                    </div>

                    <h2 className="text-sm font-semibold text-zinc-800">
                      {ambassadorCardTitles[1]}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600">
                      {t('amb_task_2')}
                    </p>
                  </article>

                  {/* Local representative */}
                  <article className="card h-full p-4">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[18px] w-[18px]"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>

                    <h2 className="text-sm font-semibold text-zinc-800">
                      {ambassadorCardTitles[2]}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600">
                      {t('amb_task_3')}
                    </p>
                  </article>
                </div>

                {/* Only show confirmed ambassadors when available */}
                {AMBASSADORS.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-sm font-semibold text-zinc-800">
                      {t('amb_list_title')}
                    </h2>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {AMBASSADORS.map((a) => (
                        <AmbassadorCard
                          key={a.name}
                          a={a}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      </div>

      {/* Pilot application modal */}
      <div
        className={
          isApplyOpen
            ? 'fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5'
            : 'hidden'
        }
        aria-hidden={!isApplyOpen}
        onClick={() => setIsApplyOpen(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pilot-modal-title"
          className="card my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-xl p-4 sm:max-h-[calc(100dvh-2.5rem)] sm:p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="pilot-modal-title"
                className="text-base font-semibold text-zinc-900"
              >
                {t('clubs_apply_title')}
              </h2>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                {t('clubs_apply_intro')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsApplyOpen(false)}
              aria-label={t('clubs_form_collapse')}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-500/30 text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              className="text-xs text-zinc-500 underline underline-offset-2"
              onClick={() => setApplyFormKey((k) => k + 1)}
            >
              {t('clubs_form_reset')}
            </button>
          </div>

          <div className="mt-3">
            <ClubPilotForm
              key={`club-${applyFormKey}`}
              t={t}
              preferredLang={lang}
            />
          </div>
        </div>
      </div>

      {/* Ambassador application modal */}
      <div
        className={
          isAmbApplyOpen
            ? 'fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5'
            : 'hidden'
        }
        aria-hidden={!isAmbApplyOpen}
        onClick={() => setIsAmbApplyOpen(false)}
      >
        <div
          ref={ambFormRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ambassador-modal-title"
          className="card my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-xl p-4 sm:max-h-[calc(100dvh-2.5rem)] sm:p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="ambassador-modal-title"
                className="text-base font-semibold text-zinc-900"
              >
                {ambassadorModalTitle}
              </h2>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                {ambassadorModalIntro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAmbApplyOpen(false)}
              aria-label={t('clubs_form_collapse')}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-500/30 text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              className="text-xs text-zinc-500 underline underline-offset-2"
              onClick={() => setAmbFormKey((k) => k + 1)}
            >
              {t('clubs_form_reset')}
            </button>
          </div>

          <div className="mt-3 [&_form]:space-y-3 [&_form>div.grid]:gap-x-3 [&_form>div.grid]:gap-y-2.5 [&_form_input:not([type=checkbox])]:rounded-lg [&_form_input:not([type=checkbox])]:py-1.5 [&_form_textarea]:rounded-lg">
            <AmbassadorForm
              key={`amb-${ambFormKey}`}
              t={t}
              preferredLang={lang}
            />
          </div>
        </div>
      </div>

      {/* Club support modal */}
      {isGiftOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5"
          onClick={() => setIsGiftOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
            className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-3 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="gift-modal-title"
                className="text-base font-semibold leading-6 text-zinc-900"
              >
                {t('clubs_gift_title')}
              </h2>

              <button
                type="button"
                onClick={() => setIsGiftOpen(false)}
                aria-label={t('clubs_form_collapse')}
                title={t('clubs_form_collapse')}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-300 text-zinc-600 transition hover:text-zinc-900 dark:border-zinc-600"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M5 5l14 14M19 5 5 19" />
                </svg>
              </button>
            </div>

            <details className="mt-2 rounded-lg border border-zinc-200 px-3 py-2 text-zinc-600 dark:border-zinc-700">
              <summary className="cursor-pointer text-xs font-medium">
                {supportDetailsLabel}
              </summary>

              <p className="mt-2 text-xs leading-5">
                {t('clubs_gift_body')}
              </p>
            </details>

            <div className="mt-3">
              <ClubGiftForm
                t={t}
                preferredLang={lang}
                clubs={pilotClubs.map((club) => ({
                  name: club.name,
                }))}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ClubCard({
  club,
  safeT,
  lang,
}: {
  club: Club;
  safeT: (key: string, fallback: string) => string;
  lang: string;
}) {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const quoteText = (() => {
    if (lang === 'ru') {
      return club.quoteRu || club.quote || club.quoteEn || club.quoteEt || null;
    }
    if (lang === 'et') {
      return club.quoteEt || club.quote || club.quoteEn || club.quoteRu || null;
    }
    return club.quoteEn || club.quote || club.quoteRu || club.quoteEt || null;
  })();

  const showSupportStats =
    typeof club.nftCount === 'number' ||
    typeof club.vigriAllocation === 'number';

  const hasPhoto = Boolean(club.pilotPhotoUrl);
  const hasLinks = Boolean(club.website || club.instagram || club.email);

  const hasExpandableContent =
    hasPhoto || hasLinks || showSupportStats || Boolean(quoteText);

  const verifiedLabel = safeT(
    'clubs_club_verified_label',
    'Verified in person'
  );

  const pilotLabel =
    club.pilotBadge || safeT('clubs_tab_pilot', 'Pilot club');

  const isEstonia = ['ee', 'estonia', 'eesti', 'эстония'].includes(
    (club.country || '').trim().toLowerCase()
  );

  const countryLabel =
    lang === 'ru'
      ? 'Эстония'
      : lang === 'et'
        ? 'Eesti'
        : 'Estonia';

  const fanRoom = showSupportStats ? (
    <div className="flex w-[150px] max-w-full items-center gap-1 rounded-lg bg-gradient-to-r from-transparent to-teal-500/12 px-1.5 py-2 dark:from-transparent dark:to-teal-300/10">
      <div
        className="relative h-11 w-[53px] shrink-0 translate-x-1"
        aria-hidden="true"
      >
        <Image
          src="/images/clubs/fan-room_light.png"
          alt=""
          fill
          unoptimized
          sizes="53px"
          className="object-contain object-right dark:hidden"
        />
        <Image
          src="/images/clubs/fan-room_black.png"
          alt=""
          fill
          unoptimized
          sizes="53px"
          className="hidden object-contain object-right dark:block"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-end gap-1.5 text-right leading-none text-zinc-700 dark:text-zinc-100">
        {typeof club.nftCount === 'number' && (
          <div className="flex items-center gap-1 whitespace-nowrap">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path
                d="m8 15 3-3 2 2 3-4 3 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="9" r="1.2" fill="currentColor" />
            </svg>

            <span className="text-[10px]">
              {safeT('clubs_club_nft_label', 'NFT')}:
            </span>

            <span className="text-[11px] font-semibold tabular-nums">
              {club.nftCount}
            </span>
          </div>
        )}

        {typeof club.vigriAllocation === 'number' && (
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-[11px] font-semibold tabular-nums">
              {club.vigriAllocation.toLocaleString()}
            </span>

            <span className="inline-flex items-center gap-1 text-[10px] font-medium">
              <Image
                src="/logos/vigri-logo.webp"
                alt=""
                width={14}
                height={14}
                unoptimized
                className="h-3.5 w-3.5 rounded-full object-contain"
                aria-hidden="true"
              />
              $VIGRI
            </span>
          </div>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      <article className="card min-w-0 overflow-hidden p-0">
        <div
          className={
            hasPhoto
              ? 'grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_206px]'
              : 'grid grid-cols-1'
          }
        >
          <div className="min-w-0 p-3">
            <div className="flex min-w-0 items-center gap-2">
              <h3 className="min-w-0 text-base font-semibold leading-tight tracking-tight text-zinc-900">
                {club.name}
              </h3>

              <div className="flex shrink-0 items-center gap-2">
                {club.verifiedInPerson && (
                  <span
                    role="img"
                    title={verifiedLabel}
                    aria-label={verifiedLabel}
                    className="inline-flex h-5 w-5 items-center justify-center text-sky-400"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3.85 8.62a4 4 0 0 1 4.77-4.77 4 4 0 0 1 6.76 0 4 4 0 0 1 4.77 4.77 4 4 0 0 1 0 6.76 4 4 0 0 1-4.77 4.77 4 4 0 0 1-6.76 0 4 4 0 0 1-4.77-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                )}

                {(club.pilotBadge || club.pilotSinceMonth) && (
                  <span
                    role="img"
                    title={pilotLabel}
                    aria-label={pilotLabel}
                    className="inline-flex h-5 w-5 items-center justify-center text-emerald-400"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 3h6" />
                      <path d="M10 3v6.2L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 9.2V3" />
                      <path d="M7.5 16h9" />
                    </svg>
                  </span>
                )}
              </div>

              {hasExpandableContent && (
                <button
                  type="button"
                  onClick={() => setIsMobileExpanded((v) => !v)}
                  aria-expanded={isMobileExpanded}
                  aria-label={
                    isMobileExpanded
                      ? 'Collapse club card'
                      : 'Expand club card'
                  }
                  className="ml-auto inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-500 md:hidden"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 7h14M5 12h14M5 17h14" />
                    <path
                      d={
                        isMobileExpanded
                          ? 'm9 21 3-3 3 3'
                          : 'm9 19 3 3 3-3'
                      }
                    />
                  </svg>
                </button>
              )}
            </div>

            <div className="mt-2 flex min-w-0 items-start gap-2">
              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl">
                {club.logoUrl ? (
                  <Image
                    src={club.logoUrl}
                    alt={club.logoAlt || `${club.name} logo`}
                    width={76}
                    height={76}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl bg-zinc-100 text-xl font-semibold text-zinc-700">
                    {club.name.trim().slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 pt-1">
                {club.category && (
                  <div className="text-[13px] font-medium capitalize leading-5 text-zinc-700">
                    {club.category}
                  </div>
                )}

                {club.city && (
                  <div className="mt-1 text-[13px] leading-[1.35] text-zinc-500">
                    {club.city}
                  </div>
                )}

                {club.country && (
                  <div className="mt-1 text-[13px] leading-[1.2] text-zinc-500">
                    {isEstonia ? (
                      <span
                        role="img"
                        title={countryLabel}
                        aria-label={countryLabel}
                        className="inline-flex cursor-help items-center"
                      >
                        <svg
                          viewBox="0 0 30 18"
                          width="24"
                          height="15"
                          xmlns="http://www.w3.org/2000/svg"
                          className="overflow-hidden rounded-[2px] ring-1 ring-white/20"
                          aria-hidden="true"
                        >
                          <rect x="0" y="0" width="30" height="6" fill="#4891D9" />
                          <rect x="0" y="6" width="30" height="6" fill="#000000" />
                          <rect x="0" y="12" width="30" height="6" fill="#FFFFFF" />
                        </svg>
                      </span>
                    ) : (
                      club.country
                    )}
                  </div>
                )}
              </div>

              {showSupportStats && (
                <div className="hidden shrink-0 -translate-x-2 sm:block">
                  {fanRoom}
                </div>
              )}
            </div>

            {hasLinks && (
              <div
                className={`${
                  isMobileExpanded ? 'flex' : 'hidden'
                } mt-3 flex-wrap items-center gap-x-3 gap-y-1 text-[12px] md:flex`}
              >
                {club.website && (
                  <a
                    href={club.website}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    Website
                  </a>
                )}

                {club.instagram && (
                  <a
                    href={club.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    Instagram
                  </a>
                )}

                {club.email && (
                  <a
                    href={`mailto:${club.email}`}
                    className="break-all underline underline-offset-2"
                  >
                    {club.email}
                  </a>
                )}
              </div>
            )}

            {showSupportStats && !isMobileExpanded && (
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-zinc-500 sm:hidden">
                {typeof club.nftCount === 'number' && (
                  <span>NFT: {club.nftCount}</span>
                )}

                {typeof club.vigriAllocation === 'number' && (
                  <span>
                    $VIGRI: {club.vigriAllocation.toLocaleString()}
                  </span>
                )}
              </div>
            )}

            {showSupportStats && isMobileExpanded && (
              <div className="mt-2 sm:hidden">
                {fanRoom}
              </div>
            )}
          </div>

          {hasPhoto && (
            <button
              type="button"
              onClick={() => setIsPhotoOpen(true)}
              aria-label={`Open ${club.name} photo`}
              className={`${
                isMobileExpanded ? 'block' : 'hidden'
              } group relative w-full self-start overflow-hidden bg-zinc-950 text-left md:block`}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={club.pilotPhotoUrl!}
                  alt={club.pilotPhotoAlt || `${club.name} photo`}
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 100vw, 206px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/50 px-2 py-1 text-[10px] font-medium text-white">
                View
              </span>

              {club.pilotPhotoCaption && (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2 text-[10px] text-white">
                  {club.pilotPhotoCaption}
                </span>
              )}
            </button>
          )}
        </div>

        {quoteText && (
          <div
            className={`${
              isMobileExpanded ? 'flex' : 'hidden'
            } items-start gap-2 px-3 pb-3 pt-2 md:flex`}
          >
            <span
              aria-hidden="true"
              className="shrink-0 text-xl leading-none text-zinc-400"
            >
              “
            </span>

            <p className="min-w-0 flex-1 text-justify text-[13px] leading-[1.45] text-zinc-700">
              {quoteText}
            </p>
          </div>
        )}
      </article>

      {hasPhoto && isPhotoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsPhotoOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 px-3 py-1.5 text-sm text-white"
              onClick={() => setIsPhotoOpen(false)}
            >
              Close
            </button>

            <Image
              src={club.pilotPhotoUrl!}
              alt={club.pilotPhotoAlt || `${club.name} photo`}
              width={1600}
              height={1200}
              unoptimized
              className="max-h-[90vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

function AmbassadorCard({
  a,
}: {
  a: Ambassador;
}) {
  return (
    <article className="card p-4 sm:p-5">
      <div className="flex gap-3">
        <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-sm font-semibold text-zinc-700">
          {a.name.trim().slice(0, 1).toUpperCase()}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-sm font-semibold text-zinc-800">
              {a.name}
            </h3>

            {a.location ? (
              <span className="text-xs text-zinc-500">
                • {a.location}
              </span>
            ) : null}
          </div>

          <p className="mt-2 text-sm text-zinc-600">
            “{a.quote}”
          </p>

          {a.social ? (
            <div className="mt-3 text-xs">
              <a
                href={a.social}
                target="_blank"
                rel="noreferrer"
                className="break-all underline underline-offset-2"
              >
                {a.social}
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}