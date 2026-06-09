import React, { useState } from "react";

const Scholarship = () => {
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    dept: "",
    year: "",
    category: "",
    income: "",
    marks: "",
    bankName: "",
    accountNo: "",
    ifsc: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Scholarship Application Submitted Successfully ✅");
    console.log(form);
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Scholarship Application Form</h1>
      <p style={styles.subtitle}>
        Fill all details carefully for eligibility verification
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>

        {/* STUDENT INFO */}
        <div style={styles.row}>
          <input name="name" placeholder="Student Name" onChange={handleChange} style={styles.input} />
          <input name="regNo" placeholder="Register Number" onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.row}>
          <input name="dept" placeholder="Department" onChange={handleChange} style={styles.input} />
          <input name="year" placeholder="Year" onChange={handleChange} style={styles.input} />
        </div>

        {/* CATEGORY */}
        <div style={styles.row}>
          <select name="category" onChange={handleChange} style={styles.input}>
            <option value="">Select Category</option>
            <option>SC</option>
            <option>ST</option>
            <option>OBC</option>
            <option>BC</option>
            <option>General</option>
          </select>

          <input name="income" placeholder="Family Annual Income" onChange={handleChange} style={styles.input} />
        </div>

        {/* ACADEMIC */}
        <div style={styles.row}>
          <input name="marks" placeholder="Last Semester Marks (%)" onChange={handleChange} style={styles.input} />
        </div>

        {/* BANK DETAILS */}
        <div style={styles.row}>
          <input name="bankName" placeholder="Bank Name" onChange={handleChange} style={styles.input} />
          <input name="accountNo" placeholder="Account Number" onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.row}>
          <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} style={styles.input} />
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
          Apply Scholarship
        </button>

      </form>

      {/* INFO CARDS */}
      <div style={styles.cardRow}>

        <div style={styles.card}>
          <h3>💰 Scholarship Types</h3>
          <p>Government / Private / Merit</p>
        </div>

        <div style={styles.card}>
          <h3>📊 Eligibility</h3>
          <p>Above 60% marks required</p>
        </div>

        <div style={styles.card}>
          <h3>⏳ Processing</h3>
          <p>7–15 working days</p>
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
    maxWidth: "850px",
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
    background: "#16a34a",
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

export default Scholarship;