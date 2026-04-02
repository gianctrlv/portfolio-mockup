function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="hero"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1b1d27, #23232d)",
          padding: "60px",
          borderRadius: "20px",
          maxWidth: "1000px",
          margin: "50px auto",
          boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
        }}
      >
        {/* LEFT SIDE: TEXT */}
        <div style={{ flex: 1, color: "#fff", paddingRight: "40px" }}>
          <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "#4fd1c5" }}>
            Gian Lagahit
          </h1>
          <p style={{ fontSize: "1.3rem", marginBottom: "10px", color: "#ccc" }}>
            BS Information Technology Student
          </p>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px", color: "#ccc" }}>
            Cordova Public College
          </p>
          <button
            style={{
              padding: "18px 40px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #4fd1c5, #81e6d9)",
              color: "#121318",
              fontWeight: "600",
              fontSize: "1.1rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 8px 25px rgba(79,209,197,0.5)",
              transition: "all 0.4s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            View My Projects
          </button>
        </div>

        {/* RIGHT SIDE: IMAGE */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <img
            src="https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/475261090_1410320823360191_2052596759209340931_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=53a332&_nc_ohc=hZbVZ-vUhPsQ7kNvwE8fnBM&_nc_oc=AdoxjyJ9ZpVrVwGIf3BmYhLpN7kV8R3UgwQG9aqIIZSydjNgmj1eKIBFPxCym6LR4TA&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=RGpQUIRKTZ5U79EGEGIY_Q&_nc_ss=7a3a8&oh=00_Af3IrDAIaCrqKgKDI069wrBFEIhtPRsunZqItXl_NVcqZA&oe=69D3F192"
            alt="Gian Lagahit"
            style={{
              width: "350px",
              height: "350px",
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 12px 40px rgba(79,209,197,0.5)",
              border: "4px solid rgba(79,209,197,0.3)",
              transition: "all 0.4s ease",
            }}
          />
        </div>
      </section>

      {/* SECTION 2: ABOUT ME */}
      <section
        style={{
          background: "#1b1d27",
          color: "#fff",
          padding: "60px",
          borderRadius: "20px",
          maxWidth: "1000px",
          margin: "50px auto",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        <h2 style={{ fontSize: "36px", marginBottom: "30px", color: "#4fd1c5" }}>
          Me
        </h2>
        <p style={{ fontSize: "1.2rem", lineHeight: "1.6", color: "#ccc", marginBottom: "20px" }}>
          Hi! I'm Gian Lagahit, a third-year BS Information Technology student at Cordova Public College.
          I am passionate about web development, programming, and creating user-friendly applications. 
          I enjoy learning new technologies and applying them to real-world projects.
        </p>
        <p style={{ fontSize: "1.2rem", lineHeight: "1.6", color: "#ccc" }}>
          My hobbies include cycling, gaming, and exploring new places. I am always eager to take on new challenges and collaborate with others to create amazing things.
        </p>
      </section>
    </>
  );
}

export default Home;