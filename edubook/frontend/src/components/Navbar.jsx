import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        📚 EduBook
      </Link>
      <div className="navbar-links">
        <Link to="/tutors">Find Tutors</Link>
        {user ? (
          <>
            {user.role === 'tutor' ? (
              <Link to="/tutor-dashboard">My Dashboard</Link>
            ) : (
              <Link to="/my-bookings">My Bookings</Link>
            )}
            <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-primary-nav">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}
