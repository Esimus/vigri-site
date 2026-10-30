'use client';

import Image from 'next/image';
import PublicHeader from '@/components/layout/PublicHeader';
import AuthModal from '@/components/AuthModal';
import { useI18n } from '@/hooks/useI18n';

const stories = [
  {
    id: 'regatta',
    sourceKey: 'story_vigri_source_eok',
    href: 'https://www.eok.ee/organisatsioon/uudised/tana-moodub-40-aastat-olumpiapurjeregati-algusest-tallinnas',
  },
  {
    id: 'creator',
    sourceKey: 'story_vigri_source_museum',
    href: 'https://olympic-museum-artefacts.zetcom.net/en/collection/item/123615/',
  },
  {
    id: 'memory',
    sourceKey: 'story_vigri_source_city',
    href: 'https://blogi.linnamuuseum.ee/tallinna-olumpiaregati-margid/',
  },
] as const;

const statistics = [
  { value: 23, labelKey: 'story_vigri_countries' },
  { value: 156, labelKey: 'story_vigri_athletes' },
  { value: 83, labelKey: 'story_vigri_boats' },
  { value: 6, labelKey: 'story_vigri_classes' },
] as const;

export default function StoryClient() {
  const { t } = useI18n();

  return (
    <>
      <PublicHeader />
      <AuthModal />

      <main className="mx-auto max-w-6xl px-4 pb-8 text-[13px] leading-normal">
        <section
          aria-labelledby="vigri-story-title"
          className="grid grid-cols-[minmax(0,1fr)_8rem] items-center gap-4 py-5 md:grid-cols-[minmax(0,1fr)_15rem] md:grid-rows-2 md:gap-x-8"
        >
          <div className="col-span-2 md:col-span-1 md:self-end">
            <p className="text-brand text-[11px] font-semibold uppercase tracking-[0.12em] lg:text-xs">
              {t('story_vigri_eyebrow')}
            </p>
            <h1
              id="vigri-story-title"
              className="my-2 text-2xl font-bold leading-tight tracking-tight md:text-[28px] lg:text-[32px]"
            >
              {t('story_vigri_title')}
            </h1>
            <p className="max-w-2xl text-sm leading-normal lg:text-base">
              {t('story_vigri_intro')}
            </p>
          </div>

          <Image
            src="/images/figures/figure-sailing.png"
            alt=""
            aria-hidden
            width={832}
            height={832}
            sizes="(min-width: 768px) 240px, 128px"
            className="col-start-2 row-start-2 h-auto w-32 -translate-x-4 self-end md:row-span-2 md:row-start-1 md:w-60"
          />

          <dl className="col-start-1 row-start-2 grid max-w-2xl gap-2 self-start md:grid-cols-4 md:gap-3">
            {statistics.map(({ value, labelKey }) => (
              <div key={labelKey} className="flex items-baseline gap-2 md:block">
                <dt className="text-xs text-[color:var(--muted)] lg:text-sm">
                  {t(labelKey)}
                </dt>
                <dd className="text-brand order-first text-[32px] font-bold leading-none md:mt-1 lg:text-[40px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            {stories.map((story) => (
              <section className="card p-4" key={story.id}>
                <h2 className="text-[15px] font-semibold leading-snug">
                  {t(`story_vigri_${story.id}_title`)}
                </h2>
                <p className="mt-2">
                  {t(`story_vigri_${story.id}_text`)}
                </p>
                <a
                  className="link-accent text-brand mt-2 inline-block text-xs"
                  href={story.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(story.sourceKey)} <span aria-hidden>↗</span>
                </a>
              </section>
            ))}
          </div>

          <section className="card p-4">
            <h2 className="text-[15px] font-semibold leading-snug">
              {t('story_vigri_today_title')}
            </h2>
            <p className="mt-2">{t('story_vigri_today_text')}</p>
            <p className="mt-2">{t('story_vigri_logo')}</p>
          </section>

          <p className="text-xs text-[color:var(--muted)]">
            {t('story_vigri_note')}
          </p>

          <nav
            className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[color:var(--border)] pt-3 text-xs"
            aria-label={t('story_vigri_sources_label')}
          >
            {stories.map((story) => (
              <a
                className="link-accent text-brand"
                key={story.id}
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(story.sourceKey)} <span aria-hidden>↗</span>
              </a>
            ))}
          </nav>
        </div>
      </main>
    </>
  );
}