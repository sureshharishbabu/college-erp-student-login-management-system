import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const cards = [
    { title: "Profile", icon: "👤", path: "/profile" },
    { title: "Admission", icon: "🎓", path: "/admission" },
    { title: "Courses", icon: "📚", path: "/courses" },
    { title: "Attendance", icon: "✅", path: "/attendance" },
    { title: "Scholarship", icon: "💰", path: "/scholarship" },
    { title: "Exam Details", icon: "📝", path: "/exam-details" },
    { title: "Mark Statement", icon: "📊", path: "/mark-statement" },
    { title: "Complaint Box", icon: "📢", path: "/complaint" },
    { title: "Feedback", icon: "⭐", path: "/feedback" },
    { title: "Bonafide Certificate", icon: "📄", path: "/bonafide" },
    { title: "Department Heads", icon: "🏢", path: "/department-heads" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
        color: "white",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "30px",
          backdropFilter: "blur(10px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>🎓 CampusGPT Dashboard</h1>
          <p style={{ marginTop: "15px" }}>
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      >
        <h2>👨‍🎓 Student Information</h2>
        <p>
          <strong>Name:</strong> Aadhish Antony
        </p>
        <p>
          <strong>Department:</strong> B.Sc Computer Science
        </p>
        <p>
          <strong>Semester:</strong> VI
        </p>
        <p>
          <strong>Attendance:</strong> 92%
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.path)}
            style={{
              background: "rgba(255,255,255,0.1)",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              cursor: "pointer",
              transition: "0.3s",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <div style={{ fontSize: "40px" }}>
              {card.icon}
            </div>

            <h3>{card.title}</h3>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        <h2>🤖 CampusGPT Assistant</h2>

        <p>
          Ask questions about attendance, exams,
          scholarships, certificates and more.
        </p>

        <button
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Launch Assistant
        </button>
      </div>
    </div>
  );
}

export default Dashboard;