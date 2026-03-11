function SectionBox({ title, children }) {
  return (
    <section className="section-box">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default SectionBox;