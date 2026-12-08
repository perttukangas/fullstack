"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "../../db";
import { users } from "../../db/schema";

export const registerUser = async (
  prevState: {
    error: string;
    values: { username: string; name: string };
  },
  formData: FormData,
) => {
  const username = formData.get("username") as string;
  const name = formData.get("name") as string;
  const password = formData.get("password") as string;
  const passwordConfirm = formData.get("passwordConfirm") as string;
  const values = { username, name };

  if (username.length < 4) {
    return { error: "Username must be at least 4 characters long", values };
  }
  if (password.length < 4) {
    return { error: "Password must be at least 4 characters long", values };
  }
  if (password !== passwordConfirm) {
    return { error: "Passwords do not match", values };
  }

  const existingUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  });
  if (existingUser) {
    return { error: "Username is already taken", values };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.insert(users).values({ username, name, passwordHash });

  redirect("/login");
};

export const generateApiToken = async () => {
  const session = await auth();
  const username = session?.user?.email;

  if (!username) {
    redirect("/login");
  }

  await db
    .update(users)
    .set({ token: randomUUID() })
    .where(eq(users.username, username));

  revalidatePath("/me");
};
