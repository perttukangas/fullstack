import { getBlogs } from "../services/blogs";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter } = await searchParams;
  const normalizedFilter = filter?.toLowerCase() ?? "";
  const blogs = getBlogs()
    .filter((blog) => blog.title.toLowerCase().includes(normalizedFilter))
    .sort((a, b) => b.likes - a.likes);

  return (
    <div>
      <h2>Blogs</h2>
      <form action="/blogs" method="get">
        <input
          type="text"
          name="filter"
          defaultValue={filter ?? ""}
          placeholder="Search by title"
        />
        <button type="submit">Search</button>
      </form>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <a href={`/blogs/${blog.id}`}>{blog.title}</a> by {blog.author},
            likes {blog.likes}, <a href={blog.url}>link</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
