function BlogCard({ title, snippet, link }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{snippet}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className="btn">
        Read More
      </a>
    </div>
  );
}

export default BlogCard;