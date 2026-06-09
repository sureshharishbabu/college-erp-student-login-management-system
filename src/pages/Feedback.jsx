import React, { useState } from "react";

const Feedback = () => {
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    category: "",
    rating: 0,
    message: ""
  });

  const [feedbacks, setFeedbacks] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRating = (value) => {
    setForm({ ...form, rating: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFeedback = {
      ...form,
      id: Date.now()
    };

    setFeedbacks([newFeedback, ...feedbacks]);

    alert("Feedback Submitted ✅");

    setForm({
      name: "",
      regNo: "",
      category: "",
      rating: 0,
      message: ""
    });
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Student Feedback System</h1>
      <p style={styles.subtitle}>Share your experience with college system</p>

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
            <option>Teaching</option>
            <option>Infrastructure</option>
            <option>Hostel</option>
            <option>Food</option>
            <option>Transport</option>
          </select>
        </div>

        {/* STAR RATING */}
        <div style={styles.ratingBox}>
          <p>Rating:</p>

          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => handleRating(star)}
              style={{
                fontSize: "25px",
                cursor: "pointer",
                color: star <= form.rating ? "#facc15" : "#ccc"
              }}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          name="message"
          placeholder="Write your feedback..."
          value={form.message}
          onChange={handleChange}
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>
          Submit Feedback
        </button>

      </form>

      {/* FEEDBACK LIST */}
      <div style={styles.listBox}>
        <h2>Recent Feedback</h2>

        {feedbacks.length === 0 ? (
          <p>No feedback yet</p>
        ) : (
          feedbacks.map((f) => (
            <div key={f.id} style={styles.card}>

              <div style={styles.cardHeader}>
                <h3>{f.name}</h3>

                <div>
                  {"★".repeat(f.rating)}
                  {"☆".repeat(5 - f.rating)}
                </div>
              </div>

              <p><b>Category:</b> {f.category}</p>
              <p>{f.message}</p>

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
    marginTop: "10px"
  },

  ratingBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#f59e0b",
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
  }
};

export default Feedback;