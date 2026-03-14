import { posts } from "../../../data/posts";
import { notFound } from "next/navigation";

export default async function PostDetail({ params }: any) {

  const { slug } = await params;
  const post = posts.find((p: any) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      flexDirection: "column"
    }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}