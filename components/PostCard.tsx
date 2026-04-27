import Link from 'next/link'
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const author = post.metadata?.author
  const categories = post.metadata?.categories || []

  if (featured) {
    return (
      <Link
        href={`/posts/${post.slug}`}
        className="group block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {featuredImage && (
            <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                width={600}
                height={450}
              />
            </div>
          )}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            {categories.length > 0 && categories[0] && (
              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold uppercase tracking-wider">
                  {getMetafieldValue(categories[0].metadata?.name) || categories[0].title}
                </span>
              </div>
            )}
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
              {post.title}
            </h3>
            {excerpt && (
              <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{excerpt}</p>
            )}
            {author && (
              <p className="text-sm text-gray-500">
                By {getMetafieldValue(author.metadata?.name) || author.title}
              </p>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-indigo-200 hover:shadow-lg transition-all"
    >
      {featuredImage && (
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={225}
          />
        </div>
      )}
      <div className="p-6">
        {categories.length > 0 && categories[0] && (
          <div className="mb-3">
            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold uppercase tracking-wider">
              {getMetafieldValue(categories[0].metadata?.name) || categories[0].title}
            </span>
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        {excerpt && (
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">{excerpt}</p>
        )}
        {author && (
          <p className="text-xs text-gray-500">
            By {getMetafieldValue(author.metadata?.name) || author.title}
          </p>
        )}
      </div>
    </Link>
  )
}