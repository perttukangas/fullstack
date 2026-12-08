"use client";

import { useActionState } from "react";
import { createBlog } from "../../actions/blogs";

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {
    error: "",
    values: { title: "", author: "", url: "" },
  });

  return (
    <div>
      <h2>Create a new blog</h2>
      {state.error && <p>{state.error}</p>}
      <form action={formAction}>
        <div>
          <label>
            Title
            <input
              type="text"
              name="title"
              defaultValue={state.values?.title}
            />
          </label>
        </div>
        <div>
          <label>
            Author
            <input
              type="text"
              name="author"
              defaultValue={state.values?.author}
            />
          </label>
        </div>
        <div>
          <label>
            URL
            <input type="url" name="url" defaultValue={state.values?.url} />
          </label>
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default NewBlog;
