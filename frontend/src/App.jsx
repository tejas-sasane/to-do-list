import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile'; // Import the new page

function App() {
  const isAuthenticated = () => localStorage.getItem("token") !== null;

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated() ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={isAuthenticated() ? <Profile /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;