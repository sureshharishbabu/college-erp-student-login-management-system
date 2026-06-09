import React, { useState } from "react";

const ComplaintBox = () => {
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    category: "",
    priority: "",
    subject: "",
    message: ""
  });

  const [complaints, setComplaints] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newComplaint = {
      ...form,
      id: Date.now(),
      status: "Pending"
    };

    setComplaints([newComplaint, ...complaints]);

    alert("Complaint Submitted Successfully ✅");

    setForm({
      name: "",
      regNo: "",
      category: "",
      priority: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Complaint Registration System</h1>
      <p style={styles.subtitle}>Raise your issues here – Admin will respond</p>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>

        <div style={styles.row}>
          <input
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="regNo"
            placeholder="Register Number"
            value={form.regNo}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.row}>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Category</option>
            <option>Academic</option>
            <option>Hostel</option>
            <option>Transport</option>
            <option>Infrastructure</option>
            <option>Others</option>
          </select>

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>

        <div style={styles.row}>
          <input
            name="subject"
            placeholder="Complaint Subject"
            value={form.subject}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <textarea
          name="message"
          placeholder="Describe your issue in detail..."
          value={form.message}
          onChange={handleChange}
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>
          Submit Complaint
        </button>

      </form>

      {/* COMPLAINT LIST */}
      <div style={styles.listBox}>
        <h2>Recent Complaints</h2>

        {complaints.length === 0 ? (
          <p>No complaints yet</p>
        ) : (
          complaints.map((c) => (
            <div key={c.id} style={styles.card}>

              <div style={styles.cardHeader}>
                <h3>{c.subject}</h3>
                <span
                  style={{
                    ...styles.status,
                    background:
                      c.status === "Pending" ? "#f59e0b" : "#22c55e"
                  }}
                >
                  {c.status}
                </span>
              </div>

              <p><b>Name:</b> {c.name}</p>
              <p><b>Category:</b> {c.category}</p>
              <p><b>Priority:</b> {c.priority}</p>
              <p>{c.message}</p>

            </div>
          ))
        )}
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
    textAlign: "center"
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "20px"
  },

  form: {
    maxWidth: "800px",
    margin: "auto",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "100px",
    marginBottom: "15px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  listBox: {
    maxWidth: "800px",
    margin: "20px auto"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginTop: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  status: {
    padding: "5px 10px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "12px"
  }
};

export default ComplaintBox;