import "../styles/style.css";

function Contact() {
  return (
    <div
      className="page"
      style={{
        padding: "50px 20px",
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "60px",
      }}
    >
      {/* CONTACT INFO & FORM CONTAINER */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        {/* CONTACT INFO */}
        <section
          style={{
            flex: "1",
            minWidth: "300px",
            background: "linear-gradient(135deg, #1b1d27, #23232d)",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
            color: "#ddd",
            transition: "all 0.3s ease",
          }}
        >
          <h2
            style={{
              fontSize: "30px",
              color: "#4fd1c5",
              marginBottom: "25px",
              borderBottom: "2px solid #4fd1c5",
              paddingBottom: "10px",
            }}
          >
            Contact Info
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              fontSize: "1.05rem",
            }}
          >
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:gianlagahit004@gmail.com"
                style={{ color: "#4fd1c5", textDecoration: "underline" }}
              >
                gianlagahit004@gmail.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a
                href="tel:09266346721"
                style={{ color: "#4fd1c5", textDecoration: "underline" }}
              >
                0926-634-6721
              </a>
            </p>
            <p>
              <strong>Facebook:</strong>{" "}
              <a
                href="https://www.facebook.com/shrekako"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#4fd1c5", textDecoration: "underline" }}
              >
                facebook.com/shrekako
              </a>
            </p>
            <p>
              <strong>Location:</strong> Catarman, Cordova, Cebu, Philippines
            </p>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section
          style={{
            flex: "1",
            minWidth: "300px",
            background: "linear-gradient(135deg, #1b1d27, #23232d)",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
            color: "#ddd",
            transition: "all 0.3s ease",
          }}
        >
          <h2
            style={{
              fontSize: "30px",
              color: "#4fd1c5",
              marginBottom: "25px",
              borderBottom: "2px solid #4fd1c5",
              paddingBottom: "10px",
            }}
          >
            Send Me a Message
          </h2>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              style={{
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #555",
                background: "#1f202a",
                color: "#ddd",
                boxShadow: "inset 0 3px 8px rgba(0,0,0,0.4)",
                transition: "all 0.3s ease",
              }}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              style={{
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #555",
                background: "#1f202a",
                color: "#ddd",
                boxShadow: "inset 0 3px 8px rgba(0,0,0,0.4)",
                transition: "all 0.3s ease",
              }}
            />
            <textarea
              rows="6"
              placeholder="Your Message"
              required
              style={{
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #555",
                background: "#1f202a",
                color: "#ddd",
                boxShadow: "inset 0 3px 8px rgba(0,0,0,0.4)",
                transition: "all 0.3s ease",
              }}
            ></textarea>
            <button
              type="submit"
              style={{
                padding: "16px 36px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #4fd1c5, #81e6d9)",
                color: "#121318",
                fontWeight: "600",
                fontSize: "1rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 25px rgba(79,209,197,0.5)",
                transition: "all 0.4s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Send Message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Contact;