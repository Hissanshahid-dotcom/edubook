import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tutors from './pages/Tutors';
import TutorProfile from './pages/TutorProfile';
import MyBookings from './pages/MyBookings';
import TutorDashboard from './pages/TutorDashboard';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tutors" element={<Tutors />} />
            <Route path="/tutor/:id" element={<TutorProfile />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/tutor-dashboard" element={<TutorDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
