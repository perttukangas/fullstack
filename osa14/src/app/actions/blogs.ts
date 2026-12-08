"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { blogs, readingList, users } from "@/db/schema";
import { addBlog, like } from "../services/blogs";

export const createBlog = async (
  prevState: { error: string; success?: boolean },
  formData: FormData,
) => {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const url = formData.get("url") as string;
  if (!title || title.length < 5) {
    return {
      error: "Blog title must be at least 5 characters long",
      success: false,
    };
  }
  if (!author || author.length < 5) {
    return {
      error: "Blog author must be at least 5 characters long",
      success: false,
    };
  }
  if (!url || url.length < 5) {
    return {
      error: "Blog URL must be at least 5 characters long",
      success: false,
    };
  }
  const username = session.user?.email;
  if (!username) {
    redirect("/login");
  }
  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
    columns: { id: true },
  });
  if (!user) {
    redirect("/login");
  }

  const blogId = await addBlog(title, author, url, user.id);
  await db.insert(readingList).values({ userId: user.id, blogId });
  revalidatePath("/blogs");
  revalidatePath("/me");
  return { error: "", success: true };
};

export const addToReadingList = async (formData: FormData) => {
  const session = await auth();
  const username = session?.user?.email;
  if (!username) {
    redirect("/login");
  }

  const blogId = Number(formData.get("blogId"));
  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
    columns: { id: true },
  });
  if (!user) {
    redirect("/login");
  }

  const blog = await db.query.blogs.findFirst({
    where: eq(blogs.id, blogId),
    columns: { userId: true },
    with: {
      readingList: {
        where: eq(readingList.userId, user.id),
        columns: { id: true },
      },
    },
  });

  if (blog && blog.userId !== user.id && blog.readingList.length === 0) {
    await db.insert(readingList).values({ userId: user.id, blogId });
  }

  revalidatePath(`/blogs/${blogId}`);
  revalidatePath("/me");
};

export const markReadingListItemAsRead = async (formData: FormData) => {
  const session = await auth();
  const username = session?.user?.email;
  if (!username) {
    redirect("/login");
  }

  const readingListId = Number(formData.get("readingListId"));
  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
    columns: { id: true },
  });
  if (!user) {
    redirect("/login");
  }

  await db
    .update(readingList)
    .set({ read: true })
    .where(
      and(eq(readingList.id, readingListId), eq(readingList.userId, user.id)),
    );

  revalidatePath("/me");
};

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await like(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/blogs");
};
