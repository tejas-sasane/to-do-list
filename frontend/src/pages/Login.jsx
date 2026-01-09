import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://to-do-list-o6dw.onrender.com/api/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      window.location.href = "/";
    } catch (err) {
      // THIS LINE SHOWS THE EXACT ERROR FROM BACKEND
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="split-screen">
        
        {/* LEFT PANEL */}
        <div className="left-panel">
          <h1 className="brand-title">To-Do List</h1>
          <p className="brand-subtitle">
            Organize your tasks, manage your time, and boost your productivity with our simple and elegant workspace.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <div className="container-auth">
            <div className="card">
              <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "1.8rem", fontWeight: "700" }}>
                Welcome Back
              </h2>
              <form onSubmit={handleSubmit}>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email Address</label>
                <input name="email" type="email" placeholder="email@example.com" onChange={handleChange} required />
                
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Password</label>
                <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required />
                
                <button type="submit" className="btn-primary-full">Login</button>
              </form>
              <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-muted)' }}>
                New user? <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Create an account</Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;