import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  // We only track email and password now
  const [formData, setFormData] = useState({
    email: "",
    password: "" 
  });
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("https://to-do-list-o6dw.onrender.com/api/auth/getuser", {
          headers: { "auth-token": token }
        });
        // Only populate the email, leave password blank
        setFormData({ 
          email: res.data.email, 
          password: "" 
        });
        setLoading(false);
      } catch (err) {
        console.error("Error fetching user data", err);
        setLoading(false);
      }
    };
    if (token) fetchUser();
    else navigate("/login");
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put("https://to-do-list-o6dw.onrender.com/api/auth/updateuser", 
        { email: formData.email, password: formData.password }, 
        { headers: { "auth-token": token } }
      );
      
      alert("Profile updated successfully!");
      navigate("/");
    } catch (err) {
      alert("Update failed: " + (err.response?.data?.error || "Unknown error"));
    }
  };

  if (loading) return <div style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>Loading...</div>;

  return (
    <div className="auth-wrapper">
      <div className="container-auth">
        <div className="card">
          <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "1.8rem", fontWeight: "700" }}>
            Edit Profile
          </h2>
          
          <form onSubmit={handleSubmit}>
            {/* Username field has been completely removed */}

            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email Address</label>
              <input 
                name="email" 
                type="email" 
                value={formData.email}
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div style={{ marginBottom: "20px" }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>New Password (Optional)</label>
              <input 
                name="password" 
                type="password" 
                placeholder="Leave blank to keep current" 
                value={formData.password}
                onChange={handleChange} 
              />
            </div>
            
            <button type="submit" className="btn-violet">
              Save Changes
            </button>
          </form>
          
          <button 
            onClick={() => navigate("/")} 
            style={{ 
              marginTop: "15px", 
              width: "100%", 
              background: "transparent", 
              border: "1px solid var(--border)", 
              color: "var(--text-muted)", 
              padding: "12px" 
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;