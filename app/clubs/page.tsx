'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  CirclePlus,
  ClipboardList,
  FlaskConical,
  Heart,
  ImageIcon,
  MapPin,
  Search,
  UsersRound,
  UserRoundPlus,
  X,
} from 'lucide-react';

import PublicHeader from '@/components/layout/PublicHeader';
import { useI18n } from '@/hooks/useI18n';
import {
  AmbassadorForm,
  ClubGiftForm,
  ClubPilotForm,
} from '@/components/forms/IntakeForms';

type ClubCategory = 'sport' | 'dance' | 'music' | 'art';
type Tab = 'pilot' | 'clubs' | 'ambassadors';
type CategoryFilter = 'all' | ClubCategory;
type Translate = (key: string) => string;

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

const FILTERS: Array<{
  value: CategoryFilter;
  label: string;
}> = [
  { value: 'all', label: 'clubs_filter_all' },
  { value: 'sport', label: 'clubs_filter_sport' },
  { value: 'dance', label: 'clubs_filter_dance' },
  { value: 'music', label: 'clubs_filter_music' },
  { value: 'art', label: 'clubs_filter_art' },
];

const actionClass =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:border-teal-500/70 hover:bg-teal-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-teal-200';

const subtleButtonClass =
  'inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 text-[13px] text-zinc-700 transition-colors hover:border-teal-500/40 hover:bg-teal-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:border-zinc-700 dark:text-zinc-200';

function tabClass(selected: boolean) {
  const base =
    'inline-flex min-h-10 items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500';

  return selected
    ? `${base} border-teal-500/50 bg-teal-500/15 text-teal-800 dark:text-teal-200`
    : `${base} border-zinc-300 text-zinc-700 hover:border-teal-500/40 hover:bg-teal-500/5 dark:border-zinc-700 dark:text-zinc-200`;
}

function normalizeTab(value: string | null): Tab {
  if (value === 'clubs' || value === 'ambassadors') {
    return value;
  }

  return 'pilot';
}

export default function ClubsPage() {
  const { t, lang } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();

  const tab = normalizeTab(searchParams.get('tab'));

  const [clubFilter, setClubFilter] =
    useState<CategoryFilter>('all');

  const [pilotClubs, setPilotClubs] = useState<Club[]>([]);
  const [pilotClubsLoading, setPilotClubsLoading] =
    useState(true);

  const [isPilotOpen, setIsPilotOpen] = useState(false);
  const [isAmbassadorOpen, setIsAmbassadorOpen] =
    useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  const [pilotFormKey, setPilotFormKey] = useState(0);
  const [ambassadorFormKey, setAmbassadorFormKey] =
    useState(0);

  const modalOpen =
    isPilotOpen || isAmbassadorOpen || isGiftOpen;

  useEffect(() => {
    let cancelled = false;

    async function loadPilotClubs() {
      setPilotClubsLoading(true);

      try {
        const response = await fetch(
          '/api/pilot-clubs?limit=100',
          { cache: 'no-store' }
        );

        if (!response.ok) {
          throw new Error('Pilot clubs unavailable');
        }

        const data =
          (await response.json()) as PilotClubsApiResponse;

        if (!cancelled) {
          setPilotClubs(data.ok ? data.items : []);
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

    void loadPilotClubs();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsPilotOpen(false);
        setIsAmbassadorOpen(false);
        setIsGiftOpen(false);
      }
    }

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  function pushWithTab(next: Tab) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    params.set('tab', next);

    router.push(`/clubs?${params.toString()}`, {
      scroll: false,
    });
  }

  const badge =
    tab === 'clubs'
      ? t('clubs_tab_clubs')
      : tab === 'pilot'
        ? t('clubs_tab_pilot')
        : t('clubs_tab_ambassadors');

  const visibleClubs =
    clubFilter === 'all'
      ? pilotClubs
      : pilotClubs.filter(
          (club) => club.category === clubFilter
        );

  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <PublicHeader />

        <main
          className="page-bg flex-1"
          style={{ minHeight: 'auto' }}
        >
          <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-7">
            {/* Page header */}
            <header>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {badge}
              </p>

              <h1 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 lg:text-2xl">
                {t('clubs_title')}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {tab === 'ambassadors'
                  ? t('amb_intro')
                  : t('clubs_intro')}
              </p>

              {/* Tabs and contextual actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className={tabClass(tab === 'clubs')}
                  aria-current={
                    tab === 'clubs' ? 'page' : undefined
                  }
                  onClick={() => pushWithTab('clubs')}
                >
                  {t('clubs_cta_view_pilots')}
                </button>

                <button
                  type="button"
                  className={tabClass(tab === 'pilot')}
                  aria-current={
                    tab === 'pilot' ? 'page' : undefined
                  }
                  onClick={() => pushWithTab('pilot')}
                >
                  {t('clubs_tab_pilot')}
                </button>

                <button
                  type="button"
                  className={tabClass(
                    tab === 'ambassadors'
                  )}
                  aria-current={
                    tab === 'ambassadors'
                      ? 'page'
                      : undefined
                  }
                  onClick={() =>
                    pushWithTab('ambassadors')
                  }
                >
                  {t('clubs_cta_ambassadors')}
                </button>

                {tab === 'clubs' && (
                  <button
                    type="button"
                    onClick={() => setIsGiftOpen(true)}
                    className={`${actionClass} ml-auto`}
                    aria-haspopup="dialog"
                  >
                    <Heart
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {t('clubs_support_cta')}
                  </button>
                )}

                {tab === 'pilot' && (
                  <button
                    id="apply"
                    type="button"
                    onClick={() => setIsPilotOpen(true)}
                    className={`${actionClass} ml-auto scroll-mt-24`}
                    aria-haspopup="dialog"
                  >
                    <CirclePlus
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {t('clubs_cta_apply')}
                  </button>
                )}

                {tab === 'ambassadors' && (
                  <button
                    type="button"
                    onClick={() =>
                      setIsAmbassadorOpen(true)
                    }
                    className={`${actionClass} ml-auto`}
                    aria-haspopup="dialog"
                  >
                    <UserRoundPlus
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {t('amb_cta_become')}
                  </button>
                )}
              </div>
            </header>

            {/* Pilot tab */}
            {tab === 'pilot' && (
              <section
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                aria-label={t('clubs_tab_pilot')}
              >
                <article className="card h-full p-4">
                  <UsersRound
                    size={20}
                    strokeWidth={1.75}
                    className="mb-3 text-teal-600 dark:text-teal-300"
                    aria-hidden="true"
                  />

                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {t('clubs_about_platform_title')}
                  </h2>

                  <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                    {t('clubs_about_platform_body')}
                  </p>
                </article>

                <article className="card h-full p-4">
                  <FlaskConical
                    size={20}
                    strokeWidth={1.75}
                    className="mb-3 text-teal-600 dark:text-teal-300"
                    aria-hidden="true"
                  />

                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {t('clubs_about_pilot_title')}
                  </h2>

                  <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                    {t('clubs_about_pilot_body')}
                  </p>
                </article>

                <article className="card h-full p-4">
                  <ClipboardList
                    size={20}
                    strokeWidth={1.75}
                    className="mb-3 text-teal-600 dark:text-teal-300"
                    aria-hidden="true"
                  />

                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {t('clubs_next_title')}
                  </h2>

                  <ul className="mt-2 space-y-1.5 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                    <li>• {t('clubs_next_1')}</li>
                    <li>• {t('clubs_next_2')}</li>
                    <li>• {t('clubs_next_3')}</li>
                  </ul>
                </article>
              </section>
            )}

            {/* Clubs tab */}
            {tab === 'clubs' && (
              <section
                className="space-y-4"
                aria-labelledby="clubs-list-heading"
              >
                <h2
                  id="clubs-list-heading"
                  className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  {t('clubs_pilot_title')}
                </h2>

                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label={t('clubs_pilot_title')}
                >
                  {FILTERS.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      className={tabClass(
                        clubFilter === value
                      )}
                      aria-pressed={clubFilter === value}
                      onClick={() =>
                        setClubFilter(value)
                      }
                    >
                      {t(label)}
                    </button>
                  ))}
                </div>

                {pilotClubsLoading ? (
                  <div
                    className="card p-4 text-sm text-zinc-600 dark:text-zinc-300"
                    role="status"
                  >
                    {t('clubs_loading')}
                  </div>
                ) : pilotClubs.length === 0 ? (
                  <div className="card p-4 text-sm text-zinc-600 dark:text-zinc-300">
                    {t('clubs_pilot_empty')}
                  </div>
                ) : visibleClubs.length === 0 ? (
                  <div className="card p-4 text-sm text-zinc-600 dark:text-zinc-300">
                    {t('clubs_filter_empty')}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
                    {visibleClubs.map((club) => (
                      <ClubCard
                        key={club.id}
                        club={club}
                        t={t}
                        lang={lang}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Ambassadors tab */}
            {tab === 'ambassadors' && (
              <section
                className="space-y-4"
                aria-label={t('clubs_tab_ambassadors')}
              >
                <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <article className="card h-full p-4">
                    <Search
                      size={20}
                      strokeWidth={1.75}
                      className="mb-3 text-teal-600 dark:text-teal-300"
                      aria-hidden="true"
                    />

                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t('amb_card_find')}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                      {t('amb_task_1')}
                    </p>
                  </article>

                  <article className="card h-full p-4">
                    <BadgeCheck
                      size={20}
                      strokeWidth={1.75}
                      className="mb-3 text-teal-600 dark:text-teal-300"
                      aria-hidden="true"
                    />

                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t('amb_card_help')}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                      {t('amb_task_2')}
                    </p>
                  </article>

                  <article className="card h-full p-4">
                    <MapPin
                      size={20}
                      strokeWidth={1.75}
                      className="mb-3 text-teal-600 dark:text-teal-300"
                      aria-hidden="true"
                    />

                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t('amb_card_represent')}
                    </h2>

                    <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                      {t('amb_task_3')}
                    </p>
                  </article>
                </div>

                {AMBASSADORS.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t('amb_list_title')}
                    </h2>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {AMBASSADORS.map((ambassador) => (
                        <AmbassadorCard
                          key={ambassador.name}
                          a={ambassador}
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
      {isPilotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5"
          onClick={() => setIsPilotOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pilot-application-title"
            className="card my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-xl p-4 sm:max-h-[calc(100dvh-2.5rem)] sm:p-5"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="pilot-application-title"
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  {t('clubs_apply_title')}
                </h2>

                <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
                  {t('clubs_apply_intro')}
                </p>
              </div>

              <button
                type="button"
                className={subtleButtonClass}
                onClick={() => setIsPilotOpen(false)}
                aria-label={t('clubs_form_collapse')}
                title={t('clubs_form_collapse')}
              >
                <X
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                className="text-xs text-zinc-500 underline underline-offset-2 dark:text-zinc-400"
                onClick={() =>
                  setPilotFormKey((key) => key + 1)
                }
              >
                {t('clubs_form_reset')}
              </button>
            </div>

            <div className="mt-3">
              <ClubPilotForm
                key={`pilot-${pilotFormKey}`}
                t={t}
                preferredLang={lang}
              />
            </div>
          </div>
        </div>
      )}

      {/* Ambassador application modal */}
      {isAmbassadorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5"
          onClick={() =>
            setIsAmbassadorOpen(false)
          }
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ambassador-application-title"
            className="card my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-xl p-4 sm:max-h-[calc(100dvh-2.5rem)] sm:p-5"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="ambassador-application-title"
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  {t('amb_apply_title')}
                </h2>

                <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
                  {t('amb_apply_intro')}
                </p>
              </div>

              <button
                type="button"
                className={subtleButtonClass}
                onClick={() =>
                  setIsAmbassadorOpen(false)
                }
                aria-label={t('clubs_form_collapse')}
                title={t('clubs_form_collapse')}
              >
                <X
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                className="text-xs text-zinc-500 underline underline-offset-2 dark:text-zinc-400"
                onClick={() =>
                  setAmbassadorFormKey((key) => key + 1)
                }
              >
                {t('clubs_form_reset')}
              </button>
            </div>

            <div className="mt-3">
              <AmbassadorForm
                key={`ambassador-${ambassadorFormKey}`}
                t={t}
                preferredLang={lang}
              />
            </div>
          </div>
        </div>
      )}

      {/* Club support modal */}
      {isGiftOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-5"
          onClick={() => setIsGiftOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="club-gift-title"
            className="card my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl p-4 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-5"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="club-gift-title"
                className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
              >
                {t('clubs_gift_title')}
              </h2>

              <button
                type="button"
                className={subtleButtonClass}
                onClick={() => setIsGiftOpen(false)}
                aria-label={t('clubs_form_collapse')}
                title={t('clubs_form_collapse')}
              >
                <X
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>

            <details className="mt-3 rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700">
              <summary className="cursor-pointer text-xs font-medium text-zinc-700 dark:text-zinc-200">
                {t('clubs_support_how')}
              </summary>

              <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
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
  t,
  lang,
}: {
  club: Club;
  t: Translate;
  lang: string;
}) {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const quoteText =
    lang === 'ru'
      ? club.quoteRu || club.quote || club.quoteEn || club.quoteEt
      : lang === 'et'
        ? club.quoteEt || club.quote || club.quoteEn || club.quoteRu
        : club.quoteEn || club.quote || club.quoteRu || club.quoteEt;

  const hasPhoto = Boolean(club.pilotPhotoUrl);
  const hasLinks = Boolean(
    club.website || club.instagram || club.email
  );

  const showSupportStats =
    typeof club.nftCount === 'number' ||
    typeof club.vigriAllocation === 'number';

  const pilotSinceText = (() => {
    const match = /^(\d{4})-(\d{2})$/.exec(
      club.pilotSinceMonth || ''
    );

    if (!match) return null;

    const month = Number(match[2]) - 1;

    if (month < 0 || month > 11) return null;

    const date = new Date(
      Date.UTC(Number(match[1]), month, 1)
    );

    const locale =
      lang === 'ru'
        ? 'ru-RU'
        : lang === 'et'
          ? 'et-EE'
          : 'en-US';

    const monthYear = new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date);

    return `${t('clubs_pilot_date_label')}: ${monthYear}`;
  })();

  useEffect(() => {
    if (!isPhotoOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsPhotoOpen(false);
      }
    }

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isPhotoOpen]);

  const pilotLabel =
    club.pilotBadge || t('clubs_tab_pilot');

  const pilotTooltip = [
    pilotLabel,
    pilotSinceText,
  ]
    .filter(Boolean)
    .join(' · ');

  const isEstonia = [
    'ee',
    'est',
    'estonia',
    'eesti',
  ].includes(
    (club.country || '').trim().toLowerCase()
  );

  const hasExpandableContent =
    hasPhoto ||
    hasLinks ||
    Boolean(quoteText) ||
    Boolean(pilotSinceText);

  // The same Fan Room content on desktop and mobile.
  // Only its dimensions adapt to smaller screens.
  const fanRoom = showSupportStats ? (
    <div className="flex w-[122px] max-w-full items-center gap-1 rounded-lg bg-gradient-to-r from-transparent to-teal-500/10 px-1.5 py-2 min-[360px]:w-[140px] sm:w-[150px] dark:to-teal-300/10">
      <div
        className="relative h-10 w-[43px] shrink-0 min-[360px]:w-[50px] sm:h-11 sm:w-[56px]"
        aria-hidden="true"
      >
        <Image
          src="/images/clubs/fan-room_light.png"
          alt=""
          fill
          unoptimized
          sizes="(min-width: 640px) 56px, (min-width: 360px) 50px, 43px"
          className="object-contain object-right dark:hidden"
        />

        <Image
          src="/images/clubs/fan-room_black.png"
          alt=""
          fill
          unoptimized
          sizes="(min-width: 640px) 56px, (min-width: 360px) 50px, 43px"
          className="hidden object-contain object-right dark:block"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-end gap-1.5 text-right leading-none text-zinc-700 dark:text-zinc-100">
        {typeof club.nftCount === 'number' && (
          <div className="flex items-center gap-1 whitespace-nowrap">
            <ImageIcon
              size={14}
              strokeWidth={1.75}
              className="shrink-0"
              aria-hidden="true"
            />

            <span className="text-[10px]">
              {t('clubs_club_nft_label')}:
            </span>

            <span className="text-[11px] font-semibold tabular-nums">
              {club.nftCount}
            </span>
          </div>
        )}

        {typeof club.vigriAllocation === 'number' && (
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-[11px] font-semibold tabular-nums">
              {club.vigriAllocation.toLocaleString(
                lang === 'ru'
                  ? 'ru-RU'
                  : lang === 'et'
                    ? 'et-EE'
                    : 'en-US'
              )}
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
        {/* Club information and photo */}
        <div
          className={
            hasPhoto
              ? 'grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_206px]'
              : 'grid grid-cols-1'
          }
        >
          <div className="min-w-0 p-3">
            {/* Club name, verification and mobile expansion */}
            <div className="relative flex min-h-8 min-w-0 items-center gap-2">
              <h3 className="min-w-0 text-base font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-100">
                {club.name}
              </h3>

              {club.verifiedInPerson && (
                <span
                  title={t('clubs_club_verified_label')}
                  aria-label={t('clubs_club_verified_label')}
                  role="img"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-sky-500 dark:text-sky-400"
                >
                  <BadgeCheck
                    size={19}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              )}

              {(club.pilotBadge || club.pilotSinceMonth) && (
                <span
                  title={pilotTooltip}
                  aria-label={pilotTooltip}
                  role="img"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-emerald-500 dark:text-emerald-400"
                >
                  <FlaskConical
                    size={19}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              )}
            </div>

            {/* Logo, club details and Fan Room */}
            <div className="relative mt-2 flex min-w-0 items-start gap-1.5 pr-10 sm:gap-2 md:pr-0">
              <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center overflow-hidden rounded-xl min-[360px]:h-[76px] min-[360px]:w-[76px]">
                {club.logoUrl ? (
                  <Image
                    src={club.logoUrl}
                    alt={club.logoAlt || club.name}
                    width={76}
                    height={76}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl bg-zinc-100 text-xl font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {club.name
                      .trim()
                      .slice(0, 1)
                      .toUpperCase()}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 pt-1">
                {club.category && (
                  <div className="text-[12px] font-medium leading-5 text-zinc-700 sm:text-[13px] dark:text-zinc-300">
                    {t(`clubs_filter_${club.category}`)}
                  </div>
                )}

                {club.city && (
                  <div className="mt-1 text-[12px] leading-[1.35] text-zinc-500 sm:text-[13px] dark:text-zinc-400">
                    {club.city}
                  </div>
                )}

                {club.country && (
                  <div className="mt-1 text-[12px] leading-4 text-zinc-500 sm:text-[13px] dark:text-zinc-400">
                    {isEstonia ? (
                      <span
                        role="img"
                        title={t('clubs_country_estonia')}
                        aria-label={t('clubs_country_estonia')}
                        className="inline-flex h-[12px] w-[19px] flex-col overflow-hidden rounded-[2px] border border-zinc-500/30 align-middle"
                      >
                        <span className="h-1/3 bg-[#4891d9]" />
                        <span className="h-1/3 bg-black" />
                        <span className="h-1/3 bg-white" />
                      </span>
                    ) : (
                      club.country
                    )}
                  </div>
                )}
              </div>

              {showSupportStats && (
                <div className="min-w-0 shrink-0">
                  {fanRoom}
                </div>
              )}

              {hasExpandableContent && (
                <button
                  type="button"
                  onClick={() =>
                    setIsMobileExpanded((open) => !open)
                  }
                  aria-expanded={isMobileExpanded}
                  aria-label={t(
                    isMobileExpanded
                      ? 'clubs_card_collapse'
                      : 'clubs_card_expand'
                  )}
                  className="absolute right-0 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-zinc-400 transition-colors hover:text-teal-600 md:hidden dark:text-zinc-300 dark:hover:text-teal-300"
                >
                  <svg
                    viewBox="0 0 24 30"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {isMobileExpanded ? (
                      <>
                        <path d="M7 9L12 4L17 9" />
                        <path d="M4 12H20" />
                        <path d="M4 16H20" />
                        <path d="M4 20H20" />
                        <path d="M4 24H20" />
                        <path d="M4 28H20" />
                      </>
                    ) : (
                      <>
                        <path d="M4 3H20" />
                        <path d="M4 7H20" />
                        <path d="M4 11H20" />
                        <path d="M4 15H20" />
                        <path d="M4 19H20" />
                        <path d="M7 23L12 28L17 23" />
                      </>
                    )}
                  </svg>
                </button>
              )}
            </div>

            {/* Contact links, available when expanded on mobile */}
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
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    {t('clubs_link_website')}
                  </a>
                )}

                {club.instagram && (
                  <a
                    href={club.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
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

            {/* Pilot participation date */}
            {isMobileExpanded && pilotSinceText && (
              <div className="mt-2 flex items-center gap-1.5 text-[11px] leading-4 text-zinc-500 md:hidden dark:text-zinc-400">
                <CalendarDays
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {pilotSinceText}
              </div>
            )}
          </div>

          {/* Club photo */}
          {hasPhoto && (
            <button
              type="button"
              onClick={() => setIsPhotoOpen(true)}
              aria-label={`${t('clubs_photo_open_label')}: ${club.name}`}
              className={`${
                isMobileExpanded ? 'block' : 'hidden'
              } group relative w-full self-start overflow-hidden bg-zinc-950 text-left md:block`}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={club.pilotPhotoUrl!}
                  alt={club.pilotPhotoAlt || club.name}
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 100vw, 206px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/55 px-2 py-1 text-[10px] font-medium text-white">
                {t('clubs_photo_view')}
              </span>

              {club.pilotPhotoCaption && (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2 text-[10px] text-white">
                  {club.pilotPhotoCaption}
                </span>
              )}
            </button>
          )}
        </div>

        {/* Club description below the photo */}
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

            <p className="min-w-0 flex-1 text-justify text-[13px] leading-[1.45] text-zinc-700 dark:text-zinc-300">
              {quoteText}
            </p>
          </div>
        )}
      </article>

      {/* Fullscreen photo */}
      {hasPhoto && isPhotoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsPhotoOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${t('clubs_photo_open_label')}: ${club.name}`}
            className="relative max-h-[90vh] max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white"
              onClick={() => setIsPhotoOpen(false)}
            >
              <X
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {t('clubs_photo_close')}
            </button>

            <Image
              src={club.pilotPhotoUrl!}
              alt={club.pilotPhotoAlt || club.name}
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
    <article className="card p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-sm font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
          {a.name
            .trim()
            .slice(0, 1)
            .toUpperCase()}
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {a.name}
          </h3>

          {a.location && (
            <p className="mt-1 text-xs text-zinc-500">
              {a.location}
            </p>
          )}

          <p className="mt-2 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
            “{a.quote}”
          </p>

          {a.social && (
            <a
              href={a.social}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block break-all text-xs underline underline-offset-2"
            >
              {a.social}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}