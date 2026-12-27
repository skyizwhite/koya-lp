import Image, { getImageProps } from "next/image";
import { content, type Locale } from "@/content";
import { Code } from "./code";
import { CopyButton } from "./copy-button";
import lisp from "@/assets/lisp.svg";
import { screenshots, type Screen } from "./screenshots";
import * as snippets from "./snippets";

const REPO = "https://github.com/skyizwhite/koya";

function Shot({
  src: { wide, phone },
  alt,
  sizes,
  eager,
  className = "",
}: {
  src: Screen;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const common = { alt, quality: 90, loading: eager ? "eager" : "lazy", fetchPriority: eager ? "high" : undefined } as const;
  const { props } = getImageProps({ ...common, src: wide, sizes });
  const onPhone = phone && getImageProps({ ...common, src: phone, sizes: "94vw" }).props;
  return (
    <picture className="contents">
      {onPhone && (
        <source
          media="(width < 40rem)"
          srcSet={onPhone.srcSet}
          sizes={onPhone.sizes}
          width={phone.width}
          height={phone.height}
          // Not a grid item of the grid the picture's own box is left out of.
          className="hidden"
        />
      )}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- the props are next/image's, alt included */}
      <img {...props} className={`shot h-auto w-full ${className}`} />
    </picture>
  );
}

function Mark() {
  return (
    <svg viewBox="5 6 22 20" className="h-6 w-auto" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16 6 20 9.64V8h3v4.36L27 16h-3v10H8V16H5ZM13.5 20v6h5v-6a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1Z" />
    </svg>
  );
}

function Roof() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="block h-(--gable) w-full"
      fill="var(--color-base)"
      aria-hidden="true"
    >
      <path d="M0 100 50 0 100 100Z" />
      <path d="M70 14h5v40h-5z" />
    </svg>
  );
}

export function Landing({ locale }: { locale: Locale }) {
  const t = content[locale];
  const shots = screenshots[locale];
  const copyLabels = { idle: t.start.copy, copied: t.start.copied, failed: t.start.copyFailed };
  const otherPath = locale === "en" ? "/ja" : "/";

  return (
    <>
      <a
        href="#content"
        className="sr-only z-10 rounded-md bg-base px-4 py-3 text-fg focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.skip}
      </a>

      <header className="bg-[linear-gradient(to_top,var(--color-base)_2px,var(--color-accent)_2px)] text-white">
        <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-20">
          <p className="flex items-center gap-2.5 text-xl font-bold">
            <Mark />
            koya
          </p>
          <nav className="flex items-center gap-4 text-[0.9375rem] sm:gap-7">
            <a href="#start" className="hidden py-3 underline-offset-4 hover:underline sm:block">
              {t.nav.start}
            </a>
            <a href={REPO} className="hidden py-3 underline-offset-4 hover:underline sm:block">
              GitHub
            </a>
            <a
              href={otherPath}
              hrefLang={locale === "en" ? "ja" : "en"}
              aria-label={t.nav.otherLabel}
              className="py-3 underline-offset-4 hover:underline"
            >
              {t.nav.other}
            </a>
          </nav>
        </div>
        <Roof />
      </header>

      <main id="content">
        <section className="wrap under-roof relative text-center">
          <h1 className="text-[2.125rem] leading-[1.1] font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl [:lang(ja)_&]:leading-[1.3] [:lang(ja)_&]:tracking-normal [:lang(ja)_&]:lg:text-[4rem]">
            {t.hero.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="lead mx-auto mt-6 max-w-[50rem] break-keep! whitespace-pre-line">{t.hero.lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#start" className="btn bg-accent text-white hover:bg-accent-deep">
              {t.hero.start}
            </a>
            <a href={REPO} className="btn border border-fg/25 hover:border-fg">
              {t.hero.github}
            </a>
          </div>
          <div className="mx-auto mt-12 max-w-[1080px] sm:mt-16">
            <Shot src={shots.list} alt={t.hero.alt} sizes="(min-width: 1144px) 1080px, (min-width: 640px) 94vw" eager className="shadow-[0_30px_60px_-30px_rgb(75_40_15/0.35)]" />
          </div>
        </section>

        <section className="wrap mt-28 sm:mt-40">
          <div className="max-w-[40rem]">
            <h2 className="h2">{t.writing.title}</h2>
            <p className="lead mt-5">{t.writing.lead}</p>
          </div>
          <div className="relative mt-10 sm:pr-[12%] sm:pb-14">
            <Shot src={shots.editor} alt={t.writing.editorAlt} sizes="(min-width: 1200px) 1000px, (min-width: 640px) 88vw" />
            <Shot
              src={shots.mobile}
              alt={t.writing.mobileAlt}
              sizes="(min-width: 1200px) 250px, 22vw"
              className="absolute right-0 bottom-0 max-w-[22%] rounded-2xl shadow-[0_24px_50px_-20px_rgb(75_40_15/0.45)] max-sm:hidden"
            />
          </div>
          <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2">
            <div className="max-sm:flex max-sm:flex-col">
              <Shot src={shots.history} alt={t.writing.historyAlt} sizes="(min-width: 1200px) 556px, (min-width: 768px) 46vw, 94vw" className="max-sm:order-last max-sm:mt-6" />
              <h3 className="h3 sm:mt-6">{t.writing.historyTitle}</h3>
              <p className="prose-s mt-2">{t.writing.historyBody}</p>
            </div>
            <div className="max-sm:flex max-sm:flex-col">
              <Shot src={shots.media} alt={t.writing.mediaAlt} sizes="(min-width: 1200px) 556px, (min-width: 768px) 46vw, 94vw" className="max-sm:order-last max-sm:mt-6" />
              <h3 className="h3 sm:mt-6">{t.writing.mediaTitle}</h3>
              <p className="prose-s mt-2">{t.writing.mediaBody}</p>
            </div>
          </div>
        </section>

        <section className="wrap mt-28 grid items-center gap-x-12 gap-y-10 sm:mt-40 lg:grid-cols-[3fr_2fr]">
          <Shot src={shots.inquiry} alt={t.inquiries.alt} sizes="(min-width: 1200px) 650px, (min-width: 1024px) 56vw, 94vw" className="order-last lg:order-first" />
          <div>
            <h2 className="h2">{t.inquiries.title}</h2>
            <p className="lead mt-5">{t.inquiries.lead}</p>
          </div>
        </section>

        <section className="wrap mt-28 sm:mt-40">
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
            <h2 className="h2">{t.spaces.title}</h2>
            <p className="lead">{t.spaces.lead}</p>
          </div>
          <div className="mt-10">
            <Shot src={shots.spaces} alt={t.spaces.alt} sizes="(min-width: 1200px) 1136px, (min-width: 640px) 94vw" />
          </div>
        </section>

        <section className="wrap mt-28 sm:mt-40">
          <div className="grid gap-x-10 gap-y-6 min-[1100px]:grid-cols-[38rem_1fr] min-[1100px]:grid-rows-[auto_1fr] min-[1100px]:gap-y-10">
            <div className="mb-4 max-w-[40rem] min-[1100px]:col-start-2 min-[1100px]:mb-0">
              <h2 className="h2">{t.models.title}</h2>
              <p className="lead mt-5">{t.models.lead}</p>
            </div>
            <Code title="koya.config.ts" source={snippets.config} className="min-[1100px]:col-start-1 min-[1100px]:row-span-2 min-[1100px]:row-start-1" />
            <Shot src={shots.form} alt={t.models.formAlt} sizes="(min-width: 1100px) 488px, 94vw" className="object-cover object-top sm:max-[1100px]:aspect-video min-[1100px]:col-start-2 min-[1100px]:self-end" />
          </div>
        </section>

        <section className="mt-28 bg-night py-20 text-[#f3ebe2] sm:mt-40 sm:py-28">
          <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 className="h2">{t.reading.title}</h2>
              <p className="lead mt-5 text-night-muted">{t.reading.lead}</p>
              <dl className="mt-10 space-y-6">
                {t.reading.points.map(([term, detail]) => (
                  <div key={term}>
                    <dt className="font-bold">{term}</dt>
                    <dd className="prose-s mt-1 text-night-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Code title="posts.ts" source={snippets.read} className="self-start bg-[#1a1511]" />
          </div>
        </section>

        <section id="start" className="wrap mt-24 mb-28 sm:mt-32 sm:mb-40">
          <h2 className="h2">{t.start.title}</h2>
          <p className="lead mt-5">{t.start.lead}</p>
          <ol className="mt-12 space-y-14">
            {[snippets.run, snippets.env, snippets.deploy].map((source, i) => (
              <li key={source} className="grid gap-x-12 gap-y-5 lg:grid-cols-[2fr_3fr]">
                <div>
                  <h3 className="h3">
                    {i + 1}. {t.start.steps[i].title}
                  </h3>
                  <p className="prose-s mt-2">{t.start.steps[i].body}</p>
                </div>
                <Code
                  title={i === 1 ? ".env" : "sh"}
                  source={source}
                  action={<CopyButton text={source} labels={copyLabels} />}
                />
              </li>
            ))}
          </ol>
          <p className="mt-7">
            <a href={`${REPO}#quick-start`} className="inline-block py-3 font-bold text-accent underline underline-offset-4 hover:text-accent-deep">
              {t.start.more}
            </a>
          </p>
        </section>
      </main>

      <footer className="bg-accent text-white">
        <div className="wrap grid grid-cols-[1fr_auto] items-center gap-4 py-12 sm:gap-x-10 sm:grid-cols-[1fr_auto_auto]">
          <p className="flex items-center gap-2.5 text-xl font-bold">
            <Mark />
            koya
          </p>
          <ul className="flex flex-wrap gap-x-7">
            {[
              [t.footer.links.github, REPO],
              [t.footer.links.releases, `${REPO}/releases`],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="block py-3 underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="https://common-lisp.net/" className="max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1">
            <Image src={lisp} alt="Common Lisp" className="h-24 w-auto" />
          </a>
        </div>
      </footer>
    </>
  );
}
