import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://to-do-list-o6dw.onrender.com/api/auth/register", formData);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="split-screen">
        
        {/* LEFT PANEL: Project Title */}
        <div className="left-panel">
          <h1 className="brand-title">To-Do List</h1>
          <p className="brand-subtitle">
            Join us today! Create an account to start tracking your goals and simplifying your daily routine.
          </p>
        </div>

        {/* RIGHT PANEL: Register Form */}
        <div className="right-panel">
          <div className="container-auth">
            <div className="card">
              <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "1.8rem", fontWeight: "700" }}>
                Create Account
              </h2>
              
              <form onSubmit={handleSubmit}>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Username</label>
                <input name="username" type="text" placeholder="johndoe" onChange={handleChange} required />

                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email Address</label>
                <input name="email" type="email" placeholder="email@example.com" onChange={handleChange} required />
                
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Password</label>
                <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required />
                
                <button type="submit" className="btn-primary-full">Sign Up</button>
              </form>
              
              <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-muted)' }}>
                Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Login</Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;