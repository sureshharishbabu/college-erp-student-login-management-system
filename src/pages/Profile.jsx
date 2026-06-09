import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
        color: "white",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 15px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        ← Back to Dashboard
      </button>

      {/* Profile Card */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          <img
            src="https://via.placeholder.com/150"
            alt="Student"
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              border: "4px solid white",
            }}
          />

          <div>
            <h1 style={{ margin: 0 }}>HARISH BABU,S</h1>
            <p>MCA MASTER OF COMPUTER APPLICATIONS</p>
            <p>Semester VI</p>
          </div>
        </div>

        {/* Details */}
        <div
          style={{
            marginTop: "30px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          <div>
            <h3>📌 Personal Details</h3>
            <p><strong>Register No:</strong> 23CS001</p>
            <p><strong>Date of Birth:</strong> 01-01-2004</p>
            <p><strong>Gender:</strong> Male</p>
          </div>

          <div>
            <h3>📞 Contact Details</h3>
            <p><strong>Email:</strong> aadhish@example.com</p>
            <p><strong>Phone:</strong> +91 9876543210</p>
            <p><strong>Address:</strong> Neyveli, Tamil Nadu</p>
          </div>

          <div>
            <h3>🎓 Academic Details</h3>
            <p><strong>Department:</strong> Computer Science</p>
            <p><strong>Semester:</strong> VI</p>
            <p><strong>CGPA:</strong> 8.5</p>
          </div>

          <div>
            <h3>📊 Performance</h3>
            <p><strong>Attendance:</strong> 92%</p>
            <p><strong>Assignments:</strong> 18 / 20</p>
            <p><strong>Internal Marks:</strong> 88%</p>
          </div>
        </div>

        {/* Skills Section */}
        <div
          style={{
            marginTop: "30px",
            background: "rgba(255,255,255,0.08)",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>💻 Skills</h3>

          <p>
            HTML • CSS • JavaScript • React • Java • Python • MongoDB
          </p>
        </div>

        {/* Achievements */}
        <div
          style={{
            marginTop: "20px",
            background: "rgba(255,255,255,0.08)",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>🏆 Achievements</h3>

          <ul>
            <li>Completed Full Stack Web Development Training</li>
            <li>Built CampusGPT Student Portal</li>
            <li>Participated in Technical Symposiums</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Profile;