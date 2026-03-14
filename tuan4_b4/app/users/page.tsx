import Link from "next/link";

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "force-cache",
    next: { revalidate: 60 }
  });

  return res.json();
}

export default async function UsersPage() {

  const users = await getUsers();

  return (
    <div style={{ textAlign: "center" }}>
      <h1>User List</h1>

      {users.map((user: any) => (
        <div
          key={user.id}
          style={{
            border: "1px solid gray",
            margin: "10px auto",
            padding: "10px",
            width: "300px"
          }}
        >
          <Link href={`/users/${user.id}`}>
            <h3>{user.name}</h3>
          </Link>

          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}