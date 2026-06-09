import React from "react";

const MarkStatement = () => {
  const student = {
    name: "Aadhish Antony",
    regNo: "21CSE101",
    dept: "CSE",
    year: "3rd Year"
  };

  const subjects = [
    { name: "Data Structures", ia1: 18, ia2: 20, sem: 75 },
    { name: "Operating Systems", ia1: 16, ia2: 19, sem: 68 },
    { name: "Database Management", ia1: 20, ia2: 18, sem: 80 },
    { name: "Computer Networks", ia1: 17, ia2: 19, sem: 72 },
    { name: "Software Engineering", ia1: 19, ia2: 20, sem: 78 }
  ];

  const totalMax = subjects.length * 100;

  const totalMarks = subjects.reduce((acc, s) => {
    return acc + s.ia1 + s.ia2 + s.sem;
  }, 0);

  const percentage = (totalMarks / totalMax) * 100;

  const grade =
    percentage >= 85
      ? "A Grade"
      : percentage >= 70
      ? "B Grade"
      : percentage >= 50
      ? "C Grade"
      : "Fail";

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Mark Statement</h1>

      {/* STUDENT INFO */}
      <div style={styles.card}>
        <h2>{student.name}</h2>
        <p>Reg No: {student.regNo}</p>
        <p>Department: {student.dept}</p>
        <p>Year: {student.year}</p>
      </div>

      {/* TABLE */}
      <div style={styles.tableBox}>
        <table style={styles.table}>

          <thead>
            <tr>
              <th>Subject</th>
              <th>IA1</th>
              <th>IA2</th>
              <th>Semester</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((sub, i) => {
              const total = sub.ia1 + sub.ia2 + sub.sem;

              return (
                <tr key={i}>
                  <td>{sub.name}</td>
                  <td>{sub.ia1}</td>
                  <td>{sub.ia2}</td>
                  <td>{sub.sem}</td>
                  <td>{total}</td>
                  <td>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "8px",
                        background: total > 120 ? "#22c55e" : "#ef4444",
                        color: "#fff"
                      }}
                    >
                      {total > 120 ? "Pass" : "Fail"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* SUMMARY */}
      <div style={styles.summaryRow}>

        <div style={styles.box}>
          <h3>Total Marks</h3>
          <h2>{totalMarks}</h2>
        </div>

        <div style={styles.box}>
          <h3>Percentage</h3>
          <h2>{percentage.toFixed(2)}%</h2>
        </div>

        <div style={styles.box}>
          <h3>Grade</h3>
          <h2 style={{ color: grade === "Fail" ? "red" : "green" }}>
            {grade}
          </h2>
        </div>

      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>📌 This is a system generated mark statement</p>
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
    marginBottom: "20px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },

  tableBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  summaryRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  },

  box: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  footer: {
    marginTop: "20px",
    textAlign: "center",
    color: "#666"
  }
};

export default MarkStatement;