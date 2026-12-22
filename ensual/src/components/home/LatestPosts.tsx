import Image from 'next/image'
import type { Post } from '../../lib/live'
import { LinkButton } from '../ui/Button'
import { SITE } from '../../data/site'

/** Newest articles, read from the blog. Hidden when the blog cannot be reached. */
export function LatestPosts({ posts }: { posts: Post[] }) {
  if (!posts.length) return null
  return (
    <section className="section on-cream-2" aria-labelledby="posts-title">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 id="posts-title" className="max-w-[16ch] text-h2" data-reveal-css>
            What we are working out right now.
          </h2>
          <LinkButton to={SITE.blog} variant="outline">
            Read the blog
          </LinkButton>
        </div>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-7">
          {posts.map((p, i) => (
            <li key={p.id} data-reveal-css style={{ transitionDelay: `${i * 90}ms` }}>
              <a href={p.link} target="_blank" rel="noopener" className="post-card group block">
                {p.image && (
                  <span className="post-image">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 32vw, 92vw" />
                  </span>
                )}
                <h3 className="mt-6 text-h3">{p.title}</h3>
                <p className="mt-3 text-ink/75">{p.excerpt}</p>
                <p className="mt-4 text-sm text-muted">{p.date}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
