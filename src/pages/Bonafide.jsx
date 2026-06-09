import React, { useState } from "react";

const Bonafide = () => {
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    dept: "",
    year: "",
    purpose: "",
    fromDate: "",
    toDate: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Bonafide Application Submitted Successfully ✅");
    console.log(form);
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Bonafide Certificate Application</h1>
      <p style={styles.subtitle}>
        Fill the details carefully for certificate request
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>

        {/* STUDENT INFO */}
        <div style={styles.row}>
          <input
            name="name"
            placeholder="Student Name"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="regNo"
            placeholder="Register Number"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.row}>
          <input
            name="dept"
            placeholder="Department (CSE, ECE...)"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="year"
            placeholder="Year (1st / 2nd / 3rd / 4th)"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* PURPOSE */}
        <div style={styles.row}>
          <select
            name="purpose"
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Purpose</option>
            <option>Scholarship</option>
            <option>Passport</option>
            <option>Bank Loan</option>
            <option>Internship</option>
            <option>Education Loan</option>
          </select>
        </div>

        {/* DATE RANGE */}
        <div style={styles.row}>
          <input
            type="date"
            name="fromDate"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="date"
            name="toDate"
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* ADDRESS */}
        <textarea
          name="address"
          placeholder="Permanent Address"
          onChange={handleChange}
          style={styles.textarea}
        />

        {/* SUBMIT */}
        <button type="submit" style={styles.button}>
          Apply Bonafide
        </button>

      </form>

      {/* INFO CARDS */}
      <div style={styles.cardRow}>

        <div style={styles.card}>
          <h3>📄 Certificate</h3>
          <p>Issued within 2–3 working days</p>
        </div>

        <div style={styles.card}>
          <h3>🏫 Office</h3>
          <p>College Admin Office</p>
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

export default Bonafide;