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
      <div data-testid="user-profile">
        <p data-testid="user-name">Name: {user.name}</p>
        <p data-testid="user-username">Username: {user.username}</p>
      </div>
      <section data-testid="api-token-section">
        <h2>API token</h2>
        {user.token ? (
          <div data-testid="token-display">
            <code data-testid="api-token">{user.token}</code>
          </div>
        ) : (
          <p data-testid="no-token-message">No token has been generated yet.</p>
        )}
        <form action={generateApiToken}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            Generate new token
          </button>
        </form>
      </section>
      <section data-testid="reading-list-section">
        <h2>Reading list</h2>
        {user.readingList.length === 0 && (
          <p data-testid="empty-reading-list">Your reading list is empty.</p>
        )}
        <section data-testid="unread-section">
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
                    data-testid={`mark-read-${id}`}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Mark as read
                  </button>
                </form>
              </li>
            ))}
          </ul>
          {unreadBlogs.length === 0 && (
            <p data-testid="no-unread-blogs">No unread blogs.</p>
          )}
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
      </section>
    </main>
  );
}
