"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useNotification } from "../components/NotificationContext";

export default function LoginPage() {
  const router = useRouter();
  const { showNotification } = useNotification();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid username or password");
    } else {
      showNotification("Logged in");
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {error && (
        <p role="alert" data-testid="error-message" style={{ color: "red" }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              required
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <button
          type="submit"
          data-testid="login-button"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Login
        </button>
      </form>
      <p>
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="text-blue-600 hover:underline dark:text-blue-300"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
