import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { generateApiToken } from "../actions/users";

export default async function MePage() {
  const session = await auth();
  const username = session?.user?.email;

  if (!username) {
    redirect("/login");
  }

  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <main>
      <h1>My profile</h1>
      <p>Name: {user.name}</p>
      <p>Username: {user.username}</p>
      <h2>API token</h2>
      {user.token ? (
        <code>{user.token}</code>
      ) : (
        <p>No token has been generated yet.</p>
      )}
      <form action={generateApiToken}>
        <button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Generate new token
        </button>
      </form>
    </main>
  );
}
