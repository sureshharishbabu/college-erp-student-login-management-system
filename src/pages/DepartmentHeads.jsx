import React from "react";

const DepartmentHeads = () => {
  const heads = [
    {
      name: "Dr. Rajesh Kumar",
      dept: "Computer Science Engineering",
      role: "HOD",
      email: "csehod@college.edu",
      phone: "+91 98765 11111"
    },
    {
      name: "Dr. Priya Sharma",
      dept: "Electronics & Communication",
      role: "HOD",
      email: "ecehod@college.edu",
      phone: "+91 98765 22222"
    },
    {
      name: "Dr. Arun Kumar",
      dept: "Mechanical Engineering",
      role: "HOD",
      email: "mechhod@college.edu",
      phone: "+91 98765 33333"
    },
    {
      name: "Dr. Meena Devi",
      dept: "Civil Engineering",
      role: "HOD",
      email: "civilhod@college.edu",
      phone: "+91 98765 44444"
    },
    {
      name: "Dr. Suresh Babu",
      dept: "Information Technology",
      role: "HOD",
      email: "ithod@college.edu",
      phone: "+91 98765 55555"
    }
  ];

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Department Heads</h1>
      <p style={styles.subtitle}>College Administration Team</p>

      <div style={styles.grid}>
        {heads.map((h, i) => (
          <div key={i} style={styles.card}>

            {/* AVATAR */}
            <div style={styles.avatar}>
              👨‍🏫
            </div>

            {/* INFO */}
            <h2>{h.name}</h2>
            <p style={styles.role}>{h.role}</p>

            <div style={styles.info}>
              <p><b>Department:</b> {h.dept}</p>
              <p><b>Email:</b> {h.email}</p>
              <p><b>Phone:</b> {h.phone}</p>
            </div>

            {/* BUTTON */}
            <button style={styles.button}>
              Contact
            </button>

          </div>
        ))}
      </div>

    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f3f4f6",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    fontSize: "28px"
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  avatar: {
    fontSize: "50px",
    marginBottom: "10px"
  },

  role: {
    color: "#4f46e5",
    fontWeight: "bold",
    marginBottom: "10px"
  },

  info: {
    textAlign: "left",
    fontSize: "14px",
    marginBottom: "10px"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default DepartmentHeads;