import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

const statusColors = { pending: '#f59e0b', confirmed: '#10b981', cancelled: '#ef4444', completed: '#6366f1' };

export default function TutorDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'tutor') return navigate('/login');
    API.get('/bookings/tutor').then((res) => {
      setBookings(res.data);
      setLoading(false);
    });
  }, [user]);

  const updateStatus = async (id, status) => {
    try {
      const res = await API.put(`/bookings/${id}/status`, { status });
      setBookings(bookings.map((b) => b._id === id ? res.data : b));
    } catch (err) {
      console.error(err);
    }
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    earnings: bookings.filter((b) => b.status === 'confirmed' || b.status === 'completed').reduce((s, b) => s + b.totalPrice, 0),
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-page">
      <h1>Tutor Dashboard</h1>
      <p className="welcome">Welcome back, {user?.name}!</p>

      <div className="stats-grid">
        <div className="stat-card"><h3>{stats.total}</h3><p>Total Bookings</p></div>
        <div className="stat-card pending"><h3>{stats.pending}</h3><p>Pending</p></div>
        <div className="stat-card confirmed"><h3>{stats.confirmed}</h3><p>Confirmed</p></div>
        <div className="stat-card earnings"><h3>PKR {stats.earnings}</h3><p>Total Earnings</p></div>
      </div>

      <h2>Recent Bookings</h2>
      {bookings.length === 0 ? (
        <p className="empty">No bookings yet. Share your profile to get started!</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((b) => (
            <div key={b._id} className="booking-item">
              <div className="booking-tutor">
                <div className="booking-avatar">{b.student?.name?.charAt(0)}</div>
                <div>
                  <h3>{b.student?.name}</h3>
                  <span>{b.student?.email}</span>
                </div>
              </div>
              <div className="booking-details">
                <span>📚 {b.subject}</span>
                <span>📅 {b.date}</span>
                <span>⏰ {b.timeSlot}</span>
                <span>💰 PKR {b.totalPrice}</span>
              </div>
              {b.notes && <p className="booking-notes">📝 {b.notes}</p>}
              <div className="booking-footer">
                <span className="status-badge" style={{ backgroundColor: statusColors[b.status] }}>{b.status}</span>
                {b.status === 'pending' && (
                  <div className="action-buttons">
                    <button onClick={() => updateStatus(b._id, 'confirmed')} className="btn-confirm">Confirm</button>
                    <button onClick={() => updateStatus(b._id, 'cancelled')} className="btn-cancel">Cancel</button>
                  </div>
                )}
                {b.status === 'confirmed' && (
                  <button onClick={() => updateStatus(b._id, 'completed')} className="btn-complete">Mark Completed</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
