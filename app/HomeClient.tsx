// app/HomeClient.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useI18n } from '../hooks/useI18n';
import { CONFIG } from '../lib/config';
import Link from 'next/link';
import Image from 'next/image';
import BeyondDigital from '@/components/BeyondDigital';
import HashDropdown from '@/components/HashDropdown';
import AuthModal from '@/components/AuthModal';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import VerifyBanner from '@/components/VerifyBanner';
import PublicHeader from '@/components/layout/PublicHeader';

export default function HomeClient() {
  const { t } = useI18n();

  // verification banner state
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyNote, setVerifyNote] = useState<string | null>(null);

  const tf = (k: string, fb: string) => {
    const v = t(k);
    return v === k ? fb : v;
  };

  // resend verification email
  async function resendVerify() {
    setVerifyNote(null);
    setVerifyLoading(true);
    try {
      await fetch('/api/auth/request-verify', { method: 'POST' });
      setVerifyNote(tf('auth.resend_ok', 'Email sent again.'));
    } catch {
      setVerifyNote(tf('auth.resend_err', 'Could not send the email. Try again later.'));
    } finally {
      setVerifyLoading(false);
    }
  }

  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const verify = (sp.get('verify') as 'sent' | 'ok' | 'invalid' | null) ?? null;

  const closeVerify = useCallback(() => {
    const q = new URLSearchParams(sp.toString());
    q.delete('verify');
    router.replace(`${pathname}?${q.toString()}`, { scroll: false });
  }, [pathname, router, sp]);

  useEffect(() => {
    if (verify === 'sent' || verify === 'ok') {
      const id = setTimeout(() => {
        closeVerify();
      }, 12000);
      return () => clearTimeout(id);
    }
  }, [verify, closeVerify]);

  return (
    <main>
      {verify && (
        <VerifyBanner
          verify={verify}
          tf={tf}
          loading={verifyLoading}
          note={verifyNote}
          onResend={resendVerify}
          onClose={closeVerify}
        />
      )}

      {/* Header */}
      <PublicHeader />

      <AuthModal />

      {/* Hero */}
      <section id="home" className="relative overflow-hidden hero-blobs">
        <div
          id="about"
          className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 pt-10 pb-6 md:pt-12 grid md:grid-cols-2 gap-8 lg:gap-10 items-center"
        >
          <div>
            <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-tight leading-[1.15]">
              {t('hero_title')}
            </h1>
            <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
              {t('hero_subtitle')}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/channels"
                className="btn btn-primary px-3.5 py-1.5 text-[13px] leading-5"
              >
                {t('home_about_community')}
              </Link>
              <Link
                href="/clubs"
                className="btn btn-outline px-3.5 py-1.5 text-[13px] leading-5"
              >
                {t('home_about_clubs')}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 surface-accent p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight">
              {t('home_about_status_title')}
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {t('home_about_status_current')}
            </p>
            <p className="mt-3 text-sm leading-6 font-medium">
              {t('home_about_status_next')}
            </p>
            <p className="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              {t('home_about_status_note')}
            </p>
          </div>
        </div>
      </section>

      {/* App concept */}
      <section id="utility" className="mx-auto max-w-6xl px-4 pt-4 pb-8 md:pt-6 md:pb-10">
        <div className="grid xl:grid-cols-[minmax(0,1fr)_18rem] gap-4 xl:gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {t('app_idea_title')}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
              {t('app_idea_intro')}
            </p>
          </div>

          <Image
            src="/images/figures/figure-football.png"
            alt=""
            width={1232}
            height={928}
            aria-hidden
            className="block w-40 sm:w-48 xl:w-72 xl:-mt-[5.25rem] xl:relative xl:z-10 h-auto justify-self-center xl:justify-self-end pointer-events-none select-none drop-shadow-xl"
            sizes="(min-width: 1280px) 288px, (min-width: 640px) 192px, 160px"
          />
        </div>

        <div className="mt-4 grid md:grid-cols-3 gap-5">
          {['discover', 'follow', 'support'].map((item) => (
            <div
              key={item}
              className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-card shadow-sm"
            >
              <h3 className="font-semibold">
                {t(`app_idea_${item}_title`)}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {t(`app_idea_${item}_desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project overview with yacht on the right */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-8 md:pt-2 md:pb-10">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-6 items-start">
          <div className="space-y-6">
            {/* Why the name card */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <div className="text-sm font-semibold tracking-tight">{t('why_name_title')}</div>
              <p className="mt-2 text-sm text-zinc-600">{t('why_name_text')}</p>
              <div className="mt-2">
                <Link
                  href="/story/vigri-1980"
                  className="inline-flex items-center gap-1 text-xs font-normal link-accent"
                >
                  {t('learn_more')} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Token and NFT overview */}
            <div id="tokenomics" className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-700 dark:bg-card">
              <h2 className="text-sm font-semibold tracking-tight">
                {t('home_assets_title')}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                {t('home_assets_text')}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <Link href="/token" className="inline-flex items-center gap-1 text-xs font-normal link-accent">
                  {t('home_assets_token_link')} <span aria-hidden>→</span>
                </Link>
                <Link href="/nft" className="inline-flex items-center gap-1 text-xs font-normal link-accent">
                  {t('home_assets_nft_link')} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Beyond digital */}
            <BeyondDigital t={t} />
          </div>

          {/* Right column image (desktop sticky) */}
          <div className="relative hidden xl:block -mt-30">
            <div className="sticky top-8">
              <Image
                src="/images/figures/figure-sailing.png"
                alt=""
                width={832}
                height={832}
                aria-hidden
                priority={false}
                className="absolute right-0 top-0 w-[28rem] max-w-none h-auto -translate-y-2 drop-shadow-xl pointer-events-none select-none"
                sizes="(min-width:1280px) 28rem, 0px"
              />
            </div>
          </div>
        </div>

        {/* Mobile yacht */}
        <div className="xl:hidden mt-6 flex justify-center">
          <Image
            src="/images/figures/figure-sailing.png"
            alt=""
            width={832}
            height={832}
            className="w-[18rem] sm:w-[22rem] h-auto drop-shadow-md pointer-events-none select-none"
            sizes="(min-width:640px) 22rem, 18rem"
            priority={false}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-8">
          <div>
            <div className="font-semibold">VIGRI • Lumiros</div>
            <div className="mt-2 text-sm text-zinc-600 max-w-md">{t('footer_note')}</div>
            <Link href="/contact" className="mt-3 inline-block text-sm hover:underline">
              {t('footer_contact')}
            </Link>
          </div>

          <div className="md:pl-6">
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div className="min-w-0">
                <div className="font-semibold text-zinc-900 mb-1">{t('footer_social')}</div>
                <ul className="space-y-1">
                  <li>
                    <a className="hover:underline" href={CONFIG.TELEGRAM_URL} target="_blank" rel="noreferrer">
                      Telegram
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href={CONFIG.X_URL} target="_blank" rel="noreferrer">
                      X (Twitter)
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href={CONFIG.DISCORD_URL} target="_blank" rel="noreferrer">
                      Discord
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href={CONFIG.GITHUB_URL} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>

              <div className="min-w-0">
                <div className="font-semibold text-zinc-900 mb-1">{t('footer_documents')}</div>
                <ul className="space-y-1">
                  <li>
                    <a className="hover:underline" href="/litepaper" rel="noreferrer">
                      {t('footer_litepaper_cs')}
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/tokenlist.json" target="_blank" rel="noreferrer">
                      {t('footer_token_json')}
                    </a>
                  </li>
                  <li>
                    <HashDropdown hash="d0e8ca1434f61daee9627a7141e0a66ee95e012e9a6c7620326b6a9936a3728b" />
                  </li>
                </ul>
              </div>

              <div className="min-w-0">
                <div className="font-semibold text-zinc-900 mb-1">{t('footer_legal')}</div>
                <ul className="space-y-1">
                  <li>
                    <a className="hover:underline" href="/privacy" rel="noreferrer">
                      {t('footer_privacy')}
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/terms" rel="noreferrer">
                      {t('footer_terms')}
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/compliance" rel="noreferrer">
                      {t('footer_compliance')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="py-4 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Lumiros. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
