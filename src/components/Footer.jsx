function Footer() {
  return (
    <footer className="footer" style={{
      background: "#2c2d36",
      padding: "40px 20px",
      borderTop: "1px solid #444",
      textAlign: "center",
      color: "#bbb",
      boxShadow: "0 -5px 20px rgba(0,0,0,0.3)",
    }}>
      
      {/* NAVIGATION BUTTONS */}
      <div style={{ marginBottom: "15px", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" }}>
        {["Home", "About", "Projects", "Blog", "Contact", "Profile"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: "#ddd",
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              fontWeight: "500",
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = "#3a3b49";
              e.currentTarget.style.color = "#a77bff";
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#ddd";
            }}
          >
            {item}
          </a>
        ))}
      </div>

      {/* COPYRIGHT */}
      <p style={{ fontSize: "0.95rem", color: "#bbb" }}>
        &copy; {new Date().getFullYear()} Gian Lagahit. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;