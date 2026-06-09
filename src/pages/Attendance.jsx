import React from "react";

const Attendance = () => {
  const attendanceData = [
    { month: "Jan", present: 85, absent: 15 },
    { month: "Feb", present: 78, absent: 22 },
    { month: "Mar", present: 92, absent: 8 },
    { month: "Apr", present: 88, absent: 12 },
    { month: "May", present: 95, absent: 5 },
    { month: "Jun", present: 90, absent: 10 }
  ];

  const totalPresent =
    attendanceData.reduce((acc, curr) => acc + curr.present, 0) /
    attendanceData.length;

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Attendance Dashboard</h1>

      {/* TOP CARDS */}
      <div style={styles.cardRow}>

        <div style={styles.card}>
          <h3>Total Attendance</h3>
          <h2>{totalPresent.toFixed(1)}%</h2>
        </div>

        <div style={styles.card}>
          <h3>Best Month</h3>
          <h2>May (95%)</h2>
        </div>

        <div style={styles.card}>
          <h3>Risk Level</h3>
          <h2 style={{ color: totalPresent < 75 ? "red" : "green" }}>
            {totalPresent < 75 ? "Low" : "Good"}
          </h2>
        </div>

      </div>

      {/* GRAPH */}
      <div style={styles.graphBox}>
        <h2>Monthly Attendance</h2>

        <div style={styles.graph}>
          {attendanceData.map((item, i) => (
            <div key={i} style={styles.barContainer}>
              
              <div
                style={{
                  ...styles.bar,
                  height: `${item.present * 2}px`
                }}
              />

              <p style={{ marginTop: "5px" }}>{item.month}</p>
              <small>{item.present}%</small>

            </div>
          ))}
        </div>
      </div>

      {/* DETAILS TABLE */}
      <div style={styles.tableBox}>
        <h2>Detailed Report</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Month</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendanceData.map((item, i) => (
              <tr key={i}>
                <td>{item.month}</td>
                <td>{item.present}%</td>
                <td>{item.absent}%</td>
                <td>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "8px",
                      background:
                        item.present > 85 ? "#22c55e" : "#ef4444",
                      color: "#fff"
                    }}
                  >
                    {item.present > 85 ? "Good" : "Low"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

  /* GRAPH */
  graphBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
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
  },

  /* TABLE */
  tableBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  table: {
    width: "100%",
    marginTop: "10px",
    borderCollapse: "collapse"
  }
};

export default Attendance;