import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getBlogById } from "../../services/blogs";
import { addToReadingList, likeBlog } from "../../actions/blogs";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  const session = await auth();
  const username = session?.user?.email;
  const user = username
    ? await db.query.users.findFirst({
        where: eq(users.username, username),
        columns: { id: true },
      })
    : undefined;

  return (
    <div data-testid="blog-detail">
      <h2 data-testid="blog-title">{blog.title}</h2>
      <p data-testid="blog-author">{blog.author}</p>
      <p>{blog.url}</p>
      <p>{blog.likes} likes</p>
      <form action={likeBlog}>
        <input type="hidden" name="id" value={blog.id} />
        <button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Like
        </button>
      </form>
      {user && user.id !== blog.userId && (
        <form action={addToReadingList}>
          <input type="hidden" name="blogId" value={blog.id} />
          <button
            type="submit"
            data-testid="add-to-reading-list-button"
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            Add to reading list
          </button>
        </form>
      )}
    </div>
  );
};

export default BlogPage;
