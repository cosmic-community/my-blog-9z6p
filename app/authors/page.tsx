import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Authors - My Blog',
  description: 'Meet our talented authors',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Authors</h1>
          <p className="text-lg text-gray-600">Meet the talented writers behind our content</p>
        </div>

        {authors.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600">No authors available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {authors.map((author) => {
              const name = getMetafieldValue(author.metadata?.name) || author.title
              const bio = getMetafieldValue(author.metadata?.bio)
              const profilePhoto = author.metadata?.profile_photo

              return (
                <Link
                  key={author.id}
                  href={`/authors/${author.slug}`}
                  className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-200 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    {profilePhoto ? (
                      <img
                        src={`${profilePhoto.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                        alt={name}
                        className="w-20 h-20 rounded-full object-cover"
                        width={80}
                        height={80}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-2xl font-bold">
                        {name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {name}
                      </h2>
                    </div>
                  </div>
                  {bio && (
                    <p className="text-gray-600 line-clamp-3 text-sm leading-relaxed">{bio}</p>
                  )}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}