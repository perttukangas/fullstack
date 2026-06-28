import { desc, eq, ilike, sql } from "drizzle-orm";
import { db } from "../../db";
import { blogs } from "../../db/schema";

export const getBlogs = async (filter: string) => {
  const where = filter ? ilike(blogs.title, `%${filter}%`) : undefined;

  return db.select().from(blogs).where(where).orderBy(desc(blogs.likes));
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  });

  if (!user) {
    throw new Error("No users available");
  }

  await db
    .insert(blogs)
    .values({ title, author, url, likes: 0, userId: user.id });
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const like = async (id: number) => {
  const blog = await getBlogById(id);
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id));
  }
};
