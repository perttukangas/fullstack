"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createBlog } from "../../actions/blogs";
import { useNotification } from "../../components/NotificationContext";

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {
    error: "",
    success: false,
  });
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      showNotification("blog created");
      router.push("/blogs");
    }
  }, [state, showNotification, router]);

  return (
    <div>
      <h2>Create a new blog</h2>
      {state.error && (
        <p role="alert" className="text-red-700">
          {state.error}
        </p>
      )}
      <form action={formAction}>
        <div>
          <label>
            Title
            <input
              type="text"
              name="title"
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            Author
            <input
              type="text"
              name="author"
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            URL
            <input
              type="url"
              name="url"
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default NewBlog;
