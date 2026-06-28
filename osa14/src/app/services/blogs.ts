const blogs = [
  {
    id: 1,
    title: "next.js utilizes React Server Components",
    author: "Someone",
    url: "https://nextjs.org/docs/advanced-features/react-18/server-components",
    likes: 0,
  },
  {
    id: 2,
    title: "next.js is built on top of React",
    author: "Other One",
    url: "https://nextjs.org/docs/getting-started",
    likes: 0,
  },
  {
    id: 3,
    title: "next.js supports both static and dynamic rendering",
    author: "Another One",
    url: "https://nextjs.org/docs/advanced-features/static-and-dynamic-rendering",
    likes: 0,
  },
];

let nextId = 4;

export const getBlogs = () => {
  return blogs;
};

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 });
};

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id);
};

export const like = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id);
  if (blog) {
    blog.likes += 1;
  }
};
