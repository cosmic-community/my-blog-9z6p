// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const email = getMetafieldValue(author.metadata?.email)
  const profilePhoto = author.metadata?.profile_photo

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <Link href="/authors" className="text-indigo-600 hover:text-indigo-700 font-medium mb-8 inline-block">
          ← Back to all authors
        </Link>

        {/* Author Header */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {profilePhoto ? (
              <img
                src={`${profilePhoto.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
                alt={name}
                className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-xl"
                width={160}
                height={160}
              />
            ) : (
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-xl">
                {name.charAt(0)}
              </div>
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">{name}</h1>
              {bio && <p className="text-lg text-gray-700 leading-relaxed mb-4">{bio}</p>}
              {email && (
                <a href={`mailto:${email}`} className="text-indigo-600 hover:text-indigo-700 font-medium">
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Author Posts */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Posts by {name} ({posts.length})
          </h2>

          {posts.length === 0 ? (
            <p className="text-gray-600">No posts by this author yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}