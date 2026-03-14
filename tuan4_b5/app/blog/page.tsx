import Link from "next/link"

const posts = [
  {
    slug: "nextjs-seo-guide",
    title: "Next.js SEO Guide",
    description: "Hướng dẫn tối ưu SEO với Next.js"
  },
  {
    slug: "learn-nextjs-fast",
    title: "Learn Next.js Fast",
    description: "Học Next.js nhanh cho người mới"
  }
]

export default function BlogPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>SEO Blog</h1>

        {posts.map((post) => (
          <div key={post.slug} style={{ margin: "20px 0" }}>
            <h2>
              <Link href={`/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h2>

            <p>{post.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}