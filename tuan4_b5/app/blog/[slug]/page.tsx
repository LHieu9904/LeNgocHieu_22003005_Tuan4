import { Metadata } from "next"

const posts = [
  {
    slug: "nextjs-seo-guide",
    title: "Next.js SEO Guide",
    description: "Hướng dẫn tối ưu SEO với Next.js",
    content: "Đây là bài viết về SEO trong Next.js."
  },
  {
    slug: "learn-nextjs-fast",
    title: "Learn Next.js Fast",
    description: "Học Next.js nhanh cho người mới",
    content: "Đây là bài viết học Next.js nhanh."
  }
]

function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {

  const { slug } = await params
  const post = getPost(slug)

  if (!post) {
    return { title: "Post not found" }
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `http://localhost:3000/blog/${slug}`,
      type: "article"
    }
  }
}

export default async function PostPage({ params }: Props) {

  const { slug } = await params
  const post = getPost(slug)

  if (!post) {
    return <h1 style={{ textAlign: "center", marginTop: "40vh" }}>Post not found</h1>
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div style={{ maxWidth: "600px", textAlign: "center" }}>
        <h1>{post.title}</h1>

        <p>{post.description}</p>

        <hr />

        <p>{post.content}</p>
      </div>
    </div>
  )
}