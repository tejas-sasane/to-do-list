import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  // States for editing a task
  const [editMode, setEditMode] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Update the URL to match your backend port
        const res = await axios.get("https://to-do-list-o6dw.onrender.com/api/tasks", {
          headers: { "auth-token": token }
        });
        setTasks(Array.isArray(res.data) ? res.data : []);
      } catch (err) { console.error(err); }
    };
    if (token) fetchTasks();
  }, [token]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      // Update the URL to match your backend port
      const res = await axios.post("https://to-do-list-o6dw.onrender.com/api/tasks", { title, description }, { headers: { "auth-token": token } });
      setTasks([...tasks, res.data]);
      setTitle(""); setDescription("");
    } catch (err) { alert("Error adding task"); }
  };

  const handleUpdate = async (id) => {
    try {
      // Update the URL to match your backend port
      const res = await axios.put(`https://to-do-list-o6dw.onrender.com/api/tasks/${id}`, { title: editTitle, description: editDesc }, { headers: { "auth-token": token } });
      setTasks(tasks.map(t => t._id === id ? res.data : t));
      setEditMode(null);
    } catch (err) { alert("Error updating task"); }
  };

  const handleDelete = async (id) => {
    try {
      // Update the URL to match your backend port
      await axios.delete(`https://to-do-list-o6dw.onrender.com/api/tasks/${id}`, { headers: { "auth-token": token } });
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) { alert("Error deleting task"); }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="workspace-wrapper">
      <div className="container-wide">
        
        {/* LEFT COLUMN */}
        <div className="left-column">
          <div className="card">
            <h2 style={{ margin: "0 0 15px 0", fontSize: "1.5rem", fontWeight: "700" }}>
              {username}'s Workspace
            </h2>
            <div style={{ display: "flex", gap: "20px", borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
              <button onClick={() => navigate("/profile")} className="nav-btn-profile">
                Profile
              </button>
              <button onClick={() => { localStorage.clear(); window.location.href="/login"; }} className="nav-btn-logout">
                Logout
              </button>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: "15px" }}>Quick Add</h3>
            <form onSubmit={handleAddTask}>
              <input placeholder="Task name..." value={title} onChange={(e) => setTitle(e.target.value)} required />
              <textarea placeholder="Description..." value={description} onChange={(e) => setDescription(e.target.value)} rows="3" />
              <button type="submit" className="btn-violet">Add Task</button>
            </form>
          </div>
          <Link to="/feedback" style={{ color: "var(--primary)", textDecoration: "none", fontSize: "0.85rem", fontWeight: "600", paddingLeft: "5px" }}>
            💡 Send Feedback
          </Link>
        </div>

        {/* RIGHT COLUMN */}
        <div className="right-column">
          <div className="card" style={{ padding: "15px" }}>
             <input 
               type="text" 
               placeholder="🔍 Search your tasks..." 
               value={searchQuery} 
               onChange={(e) => setSearchQuery(e.target.value)}
               style={{ margin: 0 }}
             />
          </div>

          <p style={{ padding: "10px", fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase" }}>
            {searchQuery ? `Results (${filteredTasks.length})` : `Tasks (${tasks.length})`}
          </p>

          {filteredTasks.map(task => (
            <div key={task._id} className="card">
              {editMode === task._id ? (
                // Edit Mode View
                <div>
                  <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                  <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} rows="2" />
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => handleUpdate(task._id)} style={{ flex: 1, background: "var(--success)", color: "white", padding: '10px' }}>Save</button>
                    <button onClick={() => setEditMode(null)} style={{ flex: 1, background: "transparent", border: "1px solid var(--border)", color: "var(--text-muted)" }}>Cancel</button>
                  </div>
                </div>
              ) : (
                // Normal View
                // FIX: Changed alignItems from 'start' to 'center'
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "1.1rem" }}>{task.title}</h4>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{task.description}</p>
                  </div>
                  {/* FIX: Added Edit button and wrapped both in a flex container */}
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => { setEditMode(task._id); setEditTitle(task.title); setEditDesc(task.description); }} style={{ background: "transparent", color: "var(--primary)", fontSize: "0.75rem", fontWeight: "700" }}>EDIT</button>
                    <button onClick={() => handleDelete(task._id)} style={{ background: "transparent", color: "var(--danger)", fontSize: "0.75rem", fontWeight: "700" }}>DELETE</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;