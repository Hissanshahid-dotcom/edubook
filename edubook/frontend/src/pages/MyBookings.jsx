import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

const statusColors = {
  pending: '#f59e0b',
  confirmed: '#10b981',
  cancelled: '#ef4444',
  completed: '#6366f1',
};

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    API.get('/bookings/my').then((res) => {
      setBookings(res.data);
      setLoading(false);
    });
  }, [user]);

  const handleCancel = async (id) => {
    try {
      await API.put(`/bookings/${id}/cancel`);
      setBookings(bookings.map((b) => b._id === id ? { ...b, status: 'cancelled' } : b));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading bookings...</div>;

  return (
    <div className="bookings-page">
      <h1>My Bookings</h1>
      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <p>No bookings yet.</p>
          <button onClick={() => navigate('/tutors')} className="btn-primary">Find a Tutor</button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((b) => (
            <div key={b._id} className="booking-item">
              <div className="booking-tutor">
                <div className="booking-avatar">{b.tutor?.name?.charAt(0)}</div>
                <div>
                  <h3>{b.tutor?.name}</h3>
                  <span className="subject-tag">{b.subject}</span>
                </div>
              </div>
              <div className="booking-details">
                <span>📅 {b.date}</span>
                <span>⏰ {b.timeSlot}</span>
                <span>⏱ {b.duration} min</span>
                <span>💰 PKR {b.totalPrice}</span>
              </div>
              {b.notes && <p className="booking-notes">📝 {b.notes}</p>}
              <div className="booking-footer">
                <span
                  className="status-badge"
                  style={{ backgroundColor: statusColors[b.status] }}
                >
                  {b.status}
                </span>
                {b.status === 'pending' && (
                  <button
                    onClick={() => handleCancel(b._id)}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
