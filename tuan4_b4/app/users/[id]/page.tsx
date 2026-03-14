import { notFound } from "next/navigation";

async function getUser(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "force-cache",
    next: { revalidate: 60 }
  });

  if (!res.ok) return null;

  return res.json();
}

export default async function UserDetail({ params }: any) {

  const { id } = await params;

  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>{user.name}</h1>

      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
    </div>
  );
}