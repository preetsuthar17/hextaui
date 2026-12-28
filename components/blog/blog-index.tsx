import { BlogCards, BlogMeta } from "@/components/blog/blog-meta"
import { CoverCard } from "@/components/site/cover-card"
import { JsonLd } from "@/components/site/json-ld"
import {
  blogDescription,
  blogLead,
  blogPosts,
  blogTitle,
  getBlogHref,
} from "@/lib/blog"
import { getBlogArticle } from "@/lib/blog-content"
import { t } from "@/lib/i18n/rich"
import { blogJsonLd } from "@/lib/structured-data"

async function BlogIndex() {
  const [latest, ...rest] = blogPosts
  const { minutes } = await getBlogArticle(latest.slug)

  return (
    <main className="mx-auto flex w-full max-w-260 flex-1 flex-col px-4 pt-12 pb-20 sm:pt-16 sm:pb-28">
      <JsonLd
        data={blogJsonLd(
          blogTitle,
          blogDescription,
          blogPosts.map((post) => ({
            path: getBlogHref(post.slug),
            headline: post.title,
          }))
        )}
      />
      <header>
        <h1 className="marketing-heading text-balance">
          {t("The hard parts, written down")}
        </h1>
        <p className="marketing-lede mt-3 max-w-xl text-pretty text-muted-foreground">
          {t(blogLead)}
        </p>
      </header>
      <div className="mt-10 flex flex-col gap-4">
        <CoverCard
          featured
          href={getBlogHref(latest.slug)}
          title={t(latest.title)}
          description={t(latest.description)}
          meta={<BlogMeta published={latest.published} minutes={minutes} />}
        />
        <BlogCards posts={rest} />
      </div>
    </main>
  )
}

export { BlogIndex }
