import BlogCard from "../components/BlogCard";
import "../styles/style.css";

function Blog() {
  const blogs = [
    { title: "Learning React", snippet: "My journey learning React.js", link: "#" },
    { title: "Tips for IT Students", snippet: "How to stay productive as an IT student", link: "#" },
  ];

  return (
    <section className="page">
      <h1>Blog</h1>
      <div className="grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.title} {...blog} />
        ))}
      </div>
    </section>
  );
}

export default Blog;