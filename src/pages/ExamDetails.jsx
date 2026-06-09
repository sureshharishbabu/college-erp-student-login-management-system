import React from "react";

const ExamDetails = () => {
  const exams = [
    { name: "Internal Assessment 1", date: "15 Feb", total: 50, scored: 42 },
    { name: "Internal Assessment 2", date: "10 Mar", total: 50, scored: 45 },
    { name: "Model Exam", date: "05 Apr", total: 100, scored: 82 },
    { name: "Practical Exam", date: "20 Apr", total: 100, scored: 90 },
    { name: "Semester Exam", date: "10 May", total: 100, scored: 78 }
  ];

  const overall =
    exams.reduce((acc, e) => acc + (e.scored / e.total) * 100, 0) /
    exams.length;

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Exam Performance Dashboard</h1>

      {/* SUMMARY CARDS */}
      <div style={styles.cardRow}>

        <div style={styles.card}>
          <h3>Overall Performance</h3>
          <h2>{overall.toFixed(1)}%</h2>
        </div>

        <div style={styles.card}>
          <h3>Best Exam</h3>
          <h2>Practical (90%)</h2>
        </div>

        <div style={styles.card}>
          <h3>Status</h3>
          <h2 style={{ color: overall > 75 ? "green" : "red" }}>
            {overall > 75 ? "Good 👍" : "Need Improvement ⚠"}
          </h2>
        </div>

      </div>

      {/* TABLE */}
      <div style={styles.tableBox}>
        <h2>Exam Details</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Exam</th>
              <th>Date</th>
              <th>Marks</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {exams.map((e, i) => {
              const percent = (e.scored / e.total) * 100;

              return (
                <tr key={i}>
                  <td>{e.name}</td>
                  <td>{e.date}</td>
                  <td>{e.scored} / {e.total}</td>
                  <td>{percent.toFixed(1)}%</td>
                  <td>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "8px",
                        background: percent > 75 ? "#22c55e" : "#ef4444",
                        color: "#fff"
                      }}
                    >
                      {percent > 75 ? "Pass" : "Low"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* BOTTOM GRAPH STYLE */}
      <div style={styles.graphBox}>
        <h2>Performance Graph</h2>

        <div style={styles.graph}>
          {exams.map((e, i) => {
            const percent = (e.scored / e.total) * 100;

            return (
              <div key={i} style={styles.barContainer}>
                <div
                  style={{
                    ...styles.bar,
                    height: `${percent * 2}px`
                  }}
                />
                <p>{e.name.split(" ")[0]}</p>
                <small>{percent.toFixed(0)}%</small>
              </div>
            );
          })}
        </div>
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

  /* CARDS */
  cardRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginBottom: "20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  /* TABLE */
  tableBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },

  table: {
    width: "100%",
    marginTop: "10px",
    borderCollapse: "collapse"
  },

  /* GRAPH */
  graphBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  graph: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: "220px",
    marginTop: "20px"
  },

  barContainer: {
    textAlign: "center"
  },

  bar: {
    width: "30px",
    background: "#4f46e5",
    borderRadius: "6px"
  }
};

export default ExamDetails;