import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};

    // Improved Email Regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Email is required!";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    // Password check
    if (!password) {
      tempErrors.password = "Password is required!";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters!";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted Successfully!");
      setEmail("");
      setPassword("");
      setErrors({});
    }
  };

  // Shared styles for cleaner JSX
  const inputContainerStyle = {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  };

  const inputStyle = {
    padding: "8px",
    marginTop: "5px",
    borderRadius: "4px",
    border: "1px solid #ccc"
  };

  return (
    <div style={{ width: "300px", margin: "80px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px", fontFamily: "sans-serif" }}>
      <h2 style={{ marginTop: 0 }}>Login Form</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Email */}
        <div style={inputContainerStyle}>
          <label>Email:</label>
          <input 
            type="text" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={inputStyle}
          />
          {errors.email && <span style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>{errors.email}</span>}
        </div>

        {/* Password */}
        <div style={inputContainerStyle}>
          <label>Password:</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={inputStyle}
          />
          {errors.password && <span style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>{errors.password}</span>}
        </div>

        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#007BFF", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
