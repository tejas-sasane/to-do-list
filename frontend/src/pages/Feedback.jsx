import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Feedback = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback sent!");
    navigate("/");
  };

  return (
    <div className="auth-wrapper">
      <div className="container">
        <div className="card">
          <h2 style={{ marginBottom: "10px" }}>Feedback</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "25px" }}>How can we make this better?</p>
          <form onSubmit={handleSubmit}>
            <textarea placeholder="Write your message here..." value={message} onChange={(e) => setMessage(e.target.value)} rows="6" required />
            <button type="submit" className="btn-primary-full">Send Feedback</button>
          </form>
          <button onClick={() => navigate("/")} style={{ background: "transparent", color: "var(--text-muted)", border: "1px solid var(--border)", width: "100%", padding: "12px", marginTop: "10px", borderRadius: "12px", cursor: "pointer" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feedback;