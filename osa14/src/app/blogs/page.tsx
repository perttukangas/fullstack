import Link from "next/link";
import { getBlogs } from "../services/blogs";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter } = await searchParams;
  const blogs = await getBlogs(filter ?? "");

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <form className="mb-4" action="/blogs" method="get">
        <input
          type="text"
          name="filter"
          data-testid="filter-input"
          defaultValue={filter ?? ""}
          placeholder="Search by title"
          className="border border-gray-400 bg-white text-gray-900 placeholder:text-gray-500"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </form>
      <ul data-testid="blogs-list" className="space-y-2">
        {blogs.map((blog) => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
            <Link
              href={`/blogs/${blog.id}`}
              className="text-blue-600 hover:underline"
            >
              {blog.title}
            </Link>{" "}
            by {blog.author}, {blog.likes} likes,{" "}
            <a href={blog.url} className="text-blue-600 hover:underline">
              link
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
