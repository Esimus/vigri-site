'use client';

import PublicHeader from '@/components/layout/PublicHeader';
import { useI18n } from '@/hooks/useI18n';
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

const content = {
  ru: {
    title: 'Официальные каналы VIGRI',
    badge: 'СООБЩЕСТВО',
    intro:
      'Все официальные ресурсы VIGRI в одном месте. Узнай, где следить за новостями, общаться, участвовать в проекте и проверять информацию.',
    websiteTitle: 'Официальный сайт VIGRI',
    websiteDescription:
      'Главный источник информации и точка взаимодействия с проектом: клубы, NFT, токен, документы и условия участия.',
    channelsTitle: 'Новости, общение и площадки',
    xTitle: 'X / Twitter',
    xDescription:
      'Основной канал коротких публикаций, новостей, анонсов и материалов о развитии проекта. Преимущественно на английском.',
    telegramTitle: 'Telegram VIGRI',
    telegramDescription:
      'Главные новости VIGRI, важные объявления, обновления NFT и ссылки на ключевые публикации. Без лишнего информационного потока.',
    discordTitle: 'Discord',
    discordDescription:
      'Обсуждения, вопросы и предложения по VIGRI, NFT и экосистеме Lumiros. Каналы на русском и английском языках.',
    lumirosTitle: 'Telegram Lumiros',
    lumirosDescription:
      'Русскоязычное сообщество экосистемы Lumiros: общение, новости VIGRI и других направлений экосистемы.',
    tensorTitle: 'Tensor — NFT',
    tensorDescription:
      'Официальная страница коллекции VIGRI Presale Collection на NFT-маркетплейсе Tensor.',
    safetyTitle: 'Проверяй официальные источники',
    safetyDescription:
      'Другие сайты, коллекции и предложения от имени VIGRI проверяй по ссылкам на этой странице. Никому не передавай секретные ключи и фразы восстановления кошелька.',
  },

  en: {
    title: 'Official VIGRI channels',
    badge: 'COMMUNITY',
    intro:
      'All official VIGRI resources in one place. Find out where to follow news, join discussions, participate in the project and verify information.',
    websiteTitle: 'Official VIGRI website',
    websiteDescription:
      'The main source of information and entry point to the project: clubs, NFTs, token, documents and participation terms.',
    channelsTitle: 'News, discussions and platforms',
    xTitle: 'X / Twitter',
    xDescription:
      'Our main channel for short posts, project news, announcements and updates. Primarily in English.',
    telegramTitle: 'Telegram VIGRI',
    telegramDescription:
      'Major VIGRI news, important announcements, NFT updates and links to key posts, without unnecessary noise.',
    discordTitle: 'Discord',
    discordDescription:
      'Discussions, questions and ideas about VIGRI, NFTs and the Lumiros ecosystem. English and Russian channels.',
    lumirosTitle: 'Telegram Lumiros',
    lumirosDescription:
      'The Russian-speaking Lumiros ecosystem community, with discussions and updates about VIGRI and other initiatives.',
    tensorTitle: 'Tensor — NFT',
    tensorDescription:
      'The official VIGRI Presale Collection page on the Tensor NFT marketplace.',
    safetyTitle: 'Verify official sources',
    safetyDescription:
      'Check other websites, collections and offers claiming to represent VIGRI against the links on this page. Never share your wallet private keys or recovery phrase.',
  },

  et: {
    title: 'VIGRI ametlikud kanalid',
    badge: 'KOGUKOND',
    intro:
      'Kõik VIGRI ametlikud kanalid ühes kohas. Siit leiad uudised, arutelud, projektis osalemise võimalused ja usaldusväärse teabe.',
    websiteTitle: 'VIGRI ametlik veebisait',
    websiteDescription:
      'Projekti peamine teabeallikas ja osalemise alguspunkt: klubid, NFT-d, token, dokumendid ja osalemistingimused.',
    channelsTitle: 'Uudised, arutelud ja platvormid',
    xTitle: 'X / Twitter',
    xDescription:
      'Peamine kanal lühikeste postituste, uudiste, teadaannete ja projekti arengut puudutava teabe jaoks. Peamiselt inglise keeles.',
    telegramTitle: 'Telegram VIGRI',
    telegramDescription:
      'VIGRI olulisemad uudised, teadaanded, NFT-uuendused ja viited tähtsamatele postitustele ilma liigse infomürata.',
    discordTitle: 'Discord',
    discordDescription:
      'Arutelud, küsimused ja ideed VIGRI, NFT-de ja Lumiros ökosüsteemi kohta. Inglis- ja venekeelsed kanalid.',
    lumirosTitle: 'Telegram Lumiros',
    lumirosDescription:
      'Lumiros ökosüsteemi venekeelne kogukond, kus arutatakse VIGRI ja teiste algatuste uudiseid.',
    tensorTitle: 'Tensor — NFT',
    tensorDescription:
      'VIGRI Presale Collectioni ametlik leht Tensor NFT-turul.',
    safetyTitle: 'Kontrolli ametlikke allikaid',
    safetyDescription:
      'Kontrolli teisi VIGRI nimel esinevaid veebisaite, kollektsioone ja pakkumisi siinsete linkide kaudu. Ära jaga oma rahakoti privaatvõtmeid ega taastamisfraasi.',
  },
} as const;

export default function ChannelsPage() {
  const { lang } = useI18n();

  const locale =
    lang === 'ru' ? 'ru' : lang === 'et' ? 'et' : 'en';

  const c = content[locale];

  const channels = [
    {
      id: 'x',
      title: c.xTitle,
      description: c.xDescription,
      url: 'https://x.com/VigriCrypto',
      icon: Megaphone,
    },
    {
      id: 'telegram-vigri',
      title: c.telegramTitle,
      description: c.telegramDescription,
      url: 'https://t.me/cryptovigri',
      icon: Send,
    },
    {
      id: 'discord',
      title: c.discordTitle,
      description: c.discordDescription,
      url: 'https://discord.gg/6YHJwsdE92',
      icon: MessagesSquare,
    },
    {
      id: 'telegram-lumiros',
      title: c.lumirosTitle,
      description: c.lumirosDescription,
      url: 'https://t.me/LumirosEcosystem',
      icon: UsersRound,
    },
    {
      id: 'tensor',
      title: c.tensorTitle,
      description: c.tensorDescription,
      url: 'https://www.tensor.trade/trade/vigri_presale_collection',
      icon: Images,
    },
  ];

  return (
    <>
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl space-y-5 px-4 py-6 lg:py-8">
        {/* Header */}
        <header className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {c.badge}
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {c.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {c.intro}
          </p>
        </header>

        {/* Primary official website */}
        <section aria-label={c.websiteTitle}>
          <a
            href="https://vigri.ee"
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
                {c.websiteTitle}
              </h2>

              <p className="mt-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                {c.websiteDescription}
              </p>

              <p className="mt-2 break-all text-[13px] font-medium text-teal-700 underline decoration-teal-500/40 underline-offset-2 dark:text-teal-300">
                https://vigri.ee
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

        {/* Official channels */}
        <section
          className="space-y-3"
          aria-labelledby="official-channels-heading"
        >
          <h2
            id="official-channels-heading"
            className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
          >
            {c.channelsTitle}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {channels.map((channel, index) => {
              const Icon = channel.icon;

              return (
                <a
                  key={channel.id}
                  href={channel.url}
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

                  <h3 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {channel.title}
                  </h3>

                  <p className="min-w-0 flex-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">
                    {channel.description}
                  </p>

                  <p className="min-w-0 break-all pt-1 text-xs font-medium text-teal-700 underline decoration-teal-500/30 underline-offset-2 dark:text-teal-300">
                    {channel.url}
                  </p>
                </a>
              );
            })}
          </div>
        </section>

        {/* Security notice */}
        <aside className="flex items-start gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <ShieldCheck
            size={20}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-300"
            aria-hidden="true"
          />

          <div className="min-w-0">
            <h2 className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
              {c.safetyTitle}
            </h2>

            <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
              {c.safetyDescription}
            </p>
          </div>
        </aside>
      </main>
    </>
  );
}