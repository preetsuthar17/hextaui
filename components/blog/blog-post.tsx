import { BlogBody, getBlogToc } from "@/components/blog/blog-body"
import { BlogCards, BlogMeta, BlogTags } from "@/components/blog/blog-meta"
import { ArticlePage } from "@/components/site/article-page"
import { JsonLd } from "@/components/site/json-ld"
import {
  blogAuthor,
  getBlogHref,
  getBlogImageHref,
  getBlogMarkdownHref,
  getRelatedBlogPosts,
} from "@/lib/blog"
import { getBlogArticle } from "@/lib/blog-content"
import { t } from "@/lib/i18n/rich"
import { blogPostingJsonLd } from "@/lib/structured-data"

async function BlogPost({ slug }: { slug: string }) {
  const { post, blocks, words, minutes } = await getBlogArticle(slug)
  const path = getBlogHref(slug)
  const related = getRelatedBlogPosts(slug)

  return (
    <ArticlePage
      title={post.title}
      lead={post.description}
      back={{ href: "/blog", label: "Blog" }}
      meta={
        <BlogMeta
          published={post.published}
          minutes={minutes}
          author={blogAuthor}
        />
      }
      markdownHref={getBlogMarkdownHref(slug)}
      coverPath={path}
      toc={getBlogToc(blocks)}
      footer={
        <>
          {related.length ? (
            <section aria-labelledby="related-posts" className="mt-20">
              <h2
                id="related-posts"
                className="mb-5 font-display text-xl font-semibold tracking-tight"
              >
                {t("Related posts")}
              </h2>
              <BlogCards posts={related} level={3} />
            </section>
          ) : null}
          <JsonLd
            data={blogPostingJsonLd({
              path,
              headline: post.title,
              description: post.description,
              published: post.published,
              tags: post.tags,
              words,
              minutes,
              image: getBlogImageHref(slug),
              author: blogAuthor,
            })}
          />
        </>
      }
    >
      <BlogBody blocks={blocks} />
      <div className="mt-12">
        <BlogTags tags={post.tags} />
      </div>
    </ArticlePage>
  )
}

export { BlogPost }
