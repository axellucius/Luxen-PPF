"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ImageOrPlaceholder from "@/components/ImageOrPlaceholder";
import { useI18n } from "@/lib/i18n/client";
import { ARTICLES, CAT_IMAGE, CAT_KEY, readMinutes, type Article, type Category } from "@/lib/articles";

const CATS: Category[] = ["ppf", "window", "wrap", "care", "service"];

const chip = (active: boolean) =>
  `min-h-11 shrink-0 rounded-full border px-5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
    active ? "border-silver-100 bg-silver-100 text-ink" : "border-line text-white/70 hover:border-silver-300 hover:text-white"
  }`;

export default function ArticleBrowser() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter(
      (a) =>
        (cat === "all" || a.category === cat) &&
        (!q || `${a.title[lang]} ${a.excerpt[lang]}`.toLowerCase().includes(q))
    );
  }, [query, cat, lang]);

  const showFeatured = query.trim() === "" && cat === "all";
  const featured = showFeatured ? filtered[0] : undefined;
  const rest = showFeatured ? filtered.slice(1) : filtered;

  const meta = (a: Article) =>
    `${t(CAT_KEY[a.category])} · ${t("blog.min", { n: readMinutes(a, lang) })}`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">{t("blog.search")}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-silver-400">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("blog.search")}
            className="min-h-12 w-full border-b border-white/20 bg-transparent pl-8 text-sm text-white placeholder:text-white/40 focus:border-silver-200 focus:outline-none"
          />
        </label>

        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
          <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>
            {t("blog.all")}
          </button>
          {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
              {t(CAT_KEY[c])}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && <p className="mt-12 text-sm text-white/60">{t("blog.none")}</p>}

      {featured && (
        <Link href={`/faq/${featured.slug}`} className="group mt-12 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
          <div className="relative aspect-[3/2] overflow-hidden rounded-sm border border-line">
            <ImageOrPlaceholder src={CAT_IMAGE[featured.category]} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-center transition-transform duration-[1400ms] ease-luxe group-hover:scale-105" label={t(CAT_KEY[featured.category])} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div>
            <p className="eyebrow">{t("blog.featured")} · {meta(featured)}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] text-silver-50 transition-colors group-hover:text-white sm:text-5xl">
              {featured.title[lang]}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">{featured.excerpt[lang]}</p>
            <span className="mt-7 inline-flex min-h-11 items-center text-xs uppercase tracking-[0.2em] text-silver-300 transition-all duration-500 ease-luxe group-hover:gap-2 group-hover:text-white">
              {t("blog.read")}
            </span>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Link key={a.slug} href={`/faq/${a.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-line">
                <ImageOrPlaceholder src={CAT_IMAGE[a.category]} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover object-center transition-transform duration-[1400ms] ease-luxe group-hover:scale-105" label={t(CAT_KEY[a.category])} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <p className="eyebrow mt-5">{meta(a)}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-silver-50 transition-colors group-hover:text-white">{a.title[lang]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{a.excerpt[lang]}</p>
              <span className="mt-5 inline-flex text-xs uppercase tracking-[0.2em] text-silver-300 transition-colors group-hover:text-white">{t("blog.read")}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}