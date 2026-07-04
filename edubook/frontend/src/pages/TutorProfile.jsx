import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'];

export default function TutorProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      API.get(`/tutors/${id}`),
      API.get(`/tutors/${id}/slots`),
    ]).then(([tutorRes, slotsRes]) => {
      setTutor(tutorRes.data);
      setSlots(slotsRes.data);
      setLoading(false);
    });
  }, [id]);

  const availableSlotsForDate = slots.filter((s) => s.date === selectedDate);

  const handleBook = async () => {
    if (!user) return navigate('/login');
    if (!selectedDate || !selectedSlot) {
      setError('Please select a date and time slot');
      return;
    }
    setBooking(true);
    setError('');
    try {
      await API.post('/bookings', {
        tutorId: id,
        subject: tutor.subject,
        date: selectedDate,
        timeSlot: selectedSlot,
        duration: 60,
        totalPrice: tutor.hourlyRate,
        notes,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!tutor) return <div className="loading">Tutor not found</div>;

  return (
    <div className="profile-page">
      <div className="profile-left">
        <div className="profile-header">
          <div className="profile-avatar">{tutor.name.charAt(0)}</div>
          <div>
            <h1>{tutor.name}</h1>
            <span className="subject-tag">{tutor.subject}</span>
            <div className="profile-meta">
              <span>⭐ {tutor.rating} rating</span>
              <span>🎓 {tutor.experience} experience</span>
              <span>💰 PKR {tutor.hourlyRate}/hr</span>
            </div>
          </div>
        </div>
        <div className="profile-bio">
          <h3>About</h3>
          <p>{tutor.bio}</p>
        </div>
      </div>

      <div className="profile-right">
        {success ? (
          <div className="success-card">
            <div className="success-icon">✅</div>
            <h2>Booking Confirmed!</h2>
            <p>Your session with {tutor.name} on {selectedDate} at {selectedSlot} has been booked.</p>
            <button onClick={() => navigate('/my-bookings')} className="btn-primary">View My Bookings</button>
          </div>
        ) : (
          <div className="booking-card">
            <h2>Book a Session</h2>
            <p className="price-tag">PKR {tutor.hourlyRate} / hour</p>

            {error && <div className="error-msg">{error}</div>}

            <label>Select Date</label>
            <input
              type="date"
              value={selectedDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => { setSelectedDate(e.target.value); setSelectedSlot(''); }}
              className="date-input"
            />

            {selectedDate && (
              <>
                <label>Select Time Slot</label>
                <div className="slots-grid">
                  {TIME_SLOTS.map((slot) => {
                    const isAvailable = availableSlotsForDate.length === 0 ||
                      availableSlotsForDate.some((s) => s.timeSlot === slot);
                    return (
                      <button
                        key={slot}
                        className={`slot-btn ${selectedSlot === slot ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''}`}
                        onClick={() => isAvailable && setSelectedSlot(slot)}
                        disabled={!isAvailable}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            <label>Notes (optional)</label>
            <textarea
              placeholder="Topics you want to cover..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="notes-input"
            />

            <button
              onClick={handleBook}
              disabled={booking}
              className="btn-book-now"
            >
              {booking ? 'Booking...' : `Book Now — PKR ${tutor.hourlyRate}`}
            </button>
            {!user && <p className="login-note">* Please <a href="/login">login</a> to book a session</p>}
          </div>
        )}
      </div>
    </div>
  );
}
