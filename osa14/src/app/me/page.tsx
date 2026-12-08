import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { markReadingListItemAsRead } from "../actions/blogs";
import { generateApiToken } from "../actions/users";

export default async function MePage() {
  const session = await auth();
  const username = session?.user?.email;

  if (!username) {
    redirect("/login");
  }

  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
    with: { readingList: { with: { blog: true } } },
  });

  if (!user) {
    redirect("/login");
  }

  const unreadBlogs = user.readingList.filter(({ read }) => !read);
  const readBlogs = user.readingList.filter(({ read }) => read);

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
      <h2>Reading list</h2>
      <section>
        <h3>Unread</h3>
        <ul>
          {unreadBlogs.map(({ id, blog }) => (
            <li key={id}>
              <a
                href={`/blogs/${blog.id}`}
                className="text-blue-400 underline hover:text-blue-300"
              >
                {blog.title}
              </a>{" "}
              by {blog.author}
              <form action={markReadingListItemAsRead}>
                <input type="hidden" name="readingListId" value={id} />
                <button
                  type="submit"
                  className="bg-blue-600 text-white hover:bg-blue-700"
                >
                  Mark as read
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Read</h3>
        <ul>
          {readBlogs.map(({ id, blog }) => (
            <li key={id}>
              <a
                href={`/blogs/${blog.id}`}
                className="text-blue-400 underline hover:text-blue-300"
              >
                {blog.title}
              </a>{" "}
              by {blog.author}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
