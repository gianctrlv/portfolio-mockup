import SectionBox from "../components/SectionBox";
import "../styles/style.css";

function About() {
  return (
    <div className="page" style={{ padding: "50px 20px", maxWidth: "1100px", margin: "0 auto" }}>
      
      {/* ABOUT ME SECTION */}
      <SectionBox title="About Me">
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "40px",
          flexWrap: "wrap",
          justifyContent: "center"
        }}>
          <img
            src="https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/475261090_1410320823360191_2052596759209340931_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=53a332&_nc_ohc=hZbVZ-vUhPsQ7kNvwE8fnBM&_nc_oc=AdoxjyJ9ZpVrVwGIf3BmYhLpN7kV8R3UgwQG9aqIIZSydjNgmj1eKIBFPxCym6LR4TA&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=RGpQUIRKTZ5U79EGEGIY_Q&_nc_ss=7a3a8&oh=00_Af3IrDAIaCrqKgKDI069wrBFEIhtPRsunZqItXl_NVcqZA&oe=69D3F192"
            alt="Gian Lagahit"
            style={{
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #4fd1c533",
              boxShadow: "0 12px 30px rgba(79,209,197,0.4)",
              transition: "all 0.4s ease",
            }}
          />
          <p style={{ fontSize: "1.15rem", color: "#ddd", lineHeight: "1.8", maxWidth: "600px" }}>
            Hi! I'm <strong>Gian Lagahit</strong>, a passionate <strong>BS Information Technology</strong> student
            from <strong>Cordova Public College</strong>. I enjoy coding, web development, creating interactive projects,
            and continuously learning new technologies to enhance my skills.
          </p>
        </div>
      </SectionBox>

      {/* EDUCATION SECTION */}
      <SectionBox title="Education">
        <p style={{ fontSize: "1.1rem", color: "#ccc" }}>
          <strong>Bachelor of Science in Information Technology</strong> <br />
          Cordova Public College, Cebu, Philippines
        </p>
      </SectionBox>

      {/* SKILLS SECTION */}
      <SectionBox title="Skills">
        <div className="grid">
          {["HTML", "CSS", "JavaScript", "React", "C#"].map(skill => (
            <div
              key={skill}
              className="card"
              style={{
                padding: "25px",
                fontWeight: "600",
                fontSize: "1.05rem",
                cursor: "pointer",
                background: "linear-gradient(135deg, #1b1d27, #222432)",
                border: "1px solid #333",
                transition: "all 0.4s ease",
                textAlign: "center",
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </SectionBox>

      {/* HOBBIES SECTION */}
      <SectionBox title="Hobbies & Interests">
        <p style={{ fontSize: "1.1rem", color: "#ccc" }}>
          Cycling, gaming, exploring new technologies, and spending time with friends and family.
        </p>
      </SectionBox>

      {/* CONTACT DETAILS */}
      <SectionBox title="Contact">
        <div style={{ lineHeight: "1.8", fontSize: "1.05rem", color: "#ccc", display: "flex", flexDirection: "column", gap: "10px" }}>
          <p>
            <strong>Email:</strong> <a href="mailto:gianlagahit004@gmail.com" style={{ color: "#4fd1c5", textDecoration: "underline" }}>gianlagahit004@gmail.com</a>
          </p>
          <p>
            <strong>Phone:</strong> <a href="tel:09266346721" style={{ color: "#4fd1c5", textDecoration: "underline" }}>0926-634-6721</a>
          </p>
          <p>
            <strong>Facebook:</strong> <a href="https://www.facebook.com/shrekako" target="_blank" rel="noopener noreferrer" style={{ color: "#4fd1c5", textDecoration: "underline" }}>facebook.com/shrekako</a>
          </p>
          <p><strong>Location:</strong> Catarman, Cordova, Cebu, Philippines</p>
        </div>
      </SectionBox>

    </div>
  );
}

export default About;