import React, { useState } from "react";

const Admission = () => {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    course: "",
    address: "",
    marks: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Admission Submitted Successfully ✅");
    console.log(form);
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Student Admission Form</h1>
      <p style={styles.subtitle}>Fill all details carefully for registration</p>

      <form onSubmit={handleSubmit} style={styles.form}>

        {/* ROW 1 */}
        <div style={styles.row}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="dob"
            type="date"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* ROW 2 */}
        <div style={styles.row}>
          <select name="gender" onChange={handleChange} style={styles.input}>
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* ROW 3 */}
        <div style={styles.row}>
          <input
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="marks"
            placeholder="12th Marks (%)"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* COURSE */}
        <div style={styles.row}>
          <select name="course" onChange={handleChange} style={styles.input}>
            <option value="">Select Course</option>
            <option>CSE</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>Mechanical</option>
            <option>Civil</option>
          </select>
        </div>

        {/* ADDRESS */}
        <textarea
          name="address"
          placeholder="Full Address"
          onChange={handleChange}
          style={styles.textarea}
        />

        {/* SUBMIT */}
        <button type="submit" style={styles.button}>
          Submit Admission
        </button>

      </form>

      {/* INFO CARDS */}
      <div style={styles.cardRow}>

        <div style={styles.card}>
          <h3>🎓 Courses</h3>
          <p>Engineering / Arts / Science</p>
        </div>

        <div style={styles.card}>
          <h3>📅 Admission Open</h3>
          <p>2026 Batch Registration</p>
        </div>

        <div style={styles.card}>
          <h3>📞 Help Desk</h3>
          <p>+91 98765 43210</p>
        </div>

      </div>

    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f4f6f8",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    fontSize: "28px",
    marginBottom: "5px"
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
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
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
    border: "1px solid #ccc",
    outline: "none"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "80px",
    marginBottom: "15px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px"
  },

  cardRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginTop: "20px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default Admission;