import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Tutors() {
  const [tutors, setTutors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/tutors').then((res) => {
      setTutors(res.data);
      setFiltered(res.data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(tutors.filter(
      (t) => t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)
    ));
  }, [search, tutors]);

  if (loading) return <div className="loading">Loading tutors...</div>;

  return (
    <div className="tutors-page">
      <div className="tutors-header">
        <h1>Find Your Tutor</h1>
        <input
          type="text"
          placeholder="Search by name or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="tutors-grid">
        {filtered.map((tutor) => (
          <div key={tutor._id} className="tutor-card">
            <div className="tutor-avatar">{tutor.name.charAt(0)}</div>
            <div className="tutor-info">
              <h3>{tutor.name}</h3>
              <span className="subject-tag">{tutor.subject}</span>
              <p className="tutor-bio">{tutor.bio?.slice(0, 80)}...</p>
              <div className="tutor-meta">
                <span className="rating">⭐ {tutor.rating}</span>
                <span className="experience">🎓 {tutor.experience}</span>
                <span className="rate">PKR {tutor.hourlyRate}/hr</span>
              </div>
            </div>
            <Link to={`/tutor/${tutor._id}`} className="btn-book">View Profile</Link>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty">No tutors found for "{search}"</p>
      )}
    </div>
  );
}
