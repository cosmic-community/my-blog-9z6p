// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getMetafieldValue } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []
  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const tags = getMetafieldValue(post.metadata?.tags)
  const tagList = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []

  return (
    <article className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back link */}
        <Link href="/posts" className="text-indigo-600 hover:text-indigo-700 font-medium mb-8 inline-block">
          ← Back to all posts
        </Link>

        {/* Header */}
        <header className="mb-8">
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <CategoryBadge key={cat.id} category={cat} />
              ))}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>
          {excerpt && (
            <p className="text-xl text-gray-600 leading-relaxed mb-6">{excerpt}</p>
          )}

          {author && (
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  className="w-12 h-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
              )}
              <div>
                <p className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {getMetafieldValue(author.metadata?.name) || author.title}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </Link>
          )}
        </header>

        {/* Featured Image */}
        {featuredImage && (
          <div className="mb-12 rounded-2xl overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-auto"
              width={1600}
              height={900}
            />
          </div>
        )}

        {/* Content */}
        {content && (
          <div
            className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-indigo-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {/* Tags */}
        {tagList.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-3 font-semibold">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tagList.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}