import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ImageOrPlaceholder from "@/components/ImageOrPlaceholder";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ARTICLES, CAT_IMAGE, CAT_KEY, getArticle, readMinutes } from "@/lib/articles";
import { getI18n } from "@/lib/i18n/server";
import { waLink } from "@/lib/site";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await getI18n();
  const a = getArticle(slug);
  if (!a) return {};
  return { title: `${a.title[lang]} — LUXEN`, description: a.excerpt[lang] };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { t, lang } = await getI18n();
  const article = getArticle(slug);
  if (!article) notFound();

  const related = [
    ...ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...ARTICLES.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 2);

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          image={CAT_IMAGE[article.category]}
          eyebrow={`${t(CAT_KEY[article.category])} · ${t("blog.min", { n: readMinutes(article, lang) })}`}
          title={article.title[lang]}
          subtitle={article.excerpt[lang]}
          breadcrumbs={[
            { label: t("crumb.home"), href: "/" },
            { label: "FAQ", href: "/faq" },
            { label: t(CAT_KEY[article.category]) },
          ]}
        />

        <article className="bg-ink py-20 sm:py-28">
          <Container>
            <div className="mx-auto max-w-2xl">
              {article.body[lang].map((b, i) => (
                <div key={i}>
                  {b.h && <h2 className="mt-12 font-display text-3xl text-silver-50">{b.h}</h2>}
                  <p className="mt-4 text-base leading-[1.8] text-white/80">{b.p}</p>
                </div>
              ))}

              <p className="mt-14 border-t border-line pt-6 text-xs leading-relaxed text-white/50">{t("blog.disclaimer")}</p>

              <div className="mt-12 border border-line bg-surface p-8">
                <h2 className="font-display text-3xl text-silver-50">{t("blog.cta")}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{t("blog.ctaP")}</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Button href={waLink(t("wa.default"))} external>{t("nav.consultWa")}</Button>
                  <Button href="/faq#tanya" variant="outline">{t("blog.ask")}</Button>
                </div>
              </div>
            </div>
          </Container>
        </article>

        <section className="bg-surface py-20 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="section-heading">{t("blog.related")}</h2>
              <Link href="/faq" className="inline-flex min-h-11 items-center text-xs uppercase tracking-[0.2em] text-silver-300 transition-colors hover:text-white">
                {t("blog.back")}
              </Link>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {related.map((a) => (
                <Link key={a.slug} href={`/faq/${a.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-line">
                    <ImageOrPlaceholder src={CAT_IMAGE[a.category]} alt="" fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover object-center transition-transform duration-[1400ms] ease-luxe group-hover:scale-105" label={t(CAT_KEY[a.category])} />
                  </div>
                  <p className="eyebrow mt-5">{t(CAT_KEY[a.category])}</p>
                  <h3 className="mt-2 font-display text-2xl text-silver-50 transition-colors group-hover:text-white">{a.title[lang]}</h3>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}