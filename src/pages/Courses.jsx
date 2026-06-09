import React from "react";

const Courses = () => {
  const courses = [
    {
      name: "Computer Science Engineering",
      code: "CSE",
      duration: "4 Years",
      credits: 160,
      dept: "Engineering",
      desc: "Programming, AI, Web Development, Data Structures"
    },
    {
      name: "Electronics & Communication",
      code: "ECE",
      duration: "4 Years",
      credits: 158,
      dept: "Engineering",
      desc: "Circuits, Embedded Systems, Communication"
    },
    {
      name: "Mechanical Engineering",
      code: "MECH",
      duration: "4 Years",
      credits: 162,
      dept: "Engineering",
      desc: "Machines, Design, Manufacturing"
    },
    {
      name: "Civil Engineering",
      code: "CIVIL",
      duration: "4 Years",
      credits: 160,
      dept: "Engineering",
      desc: "Structures, Construction, Planning"
    },
    {
      name: "Artificial Intelligence",
      code: "AI",
      duration: "2 Years",
      credits: 80,
      dept: "Specialization",
      desc: "Machine Learning, Deep Learning, NLP"
    },
    {
      name: "Data Science",
      code: "DS",
      duration: "2 Years",
      credits: 78,
      dept: "Specialization",
      desc: "Data Analysis, Python, Visualization"
    }
  ];

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Available Courses</h1>
      <p style={styles.subtitle}>
        Explore engineering & specialization programs
      </p>

      {/* COURSE GRID */}
      <div style={styles.grid}>
        {courses.map((course, i) => (
          <div key={i} style={styles.card}>

            {/* HEADER */}
            <div style={styles.header}>
              <h2>{course.code}</h2>
              <span style={styles.tag}>{course.dept}</span>
            </div>

            {/* BODY */}
            <h3>{course.name}</h3>
            <p style={styles.desc}>{course.desc}</p>

            {/* INFO */}
            <div style={styles.info}>
              <p>⏳ {course.duration}</p>
              <p>🎓 {course.credits} Credits</p>
            </div>

            {/* BUTTON */}
            <button style={styles.button}>
              View Details
            </button>

          </div>
        ))}
      </div>

      {/* FOOTER INFO */}
      <div style={styles.footerBox}>
        <h3>📢 Admission Open</h3>
        <p>2026 Batch Registration Started – Apply Now</p>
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
    fontSize: "30px",
    marginBottom: "5px"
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
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  tag: {
    background: "#4f46e5",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "8px",
    fontSize: "12px"
  },

  desc: {
    color: "#555",
    margin: "10px 0"
  },

  info: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    marginBottom: "10px"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  footerBox: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default Courses;