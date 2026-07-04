import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Find the Perfect <span className="highlight">Tutor</span> for You</h1>
          <p>Connect with expert tutors for Math, Physics, English, Chemistry, and Computer Science. Book sessions instantly.</p>
          <div className="hero-buttons">
            <Link to="/tutors" className="btn-primary">Browse Tutors</Link>
            <Link to="/register" className="btn-secondary">Become a Tutor</Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>50+</h3>
            <p>Expert Tutors</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Sessions Booked</p>
          </div>
          <div className="stat">
            <h3>4.9★</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </div>

      <div className="subjects-section">
        <h2>Popular Subjects</h2>
        <div className="subjects-grid">
          {[
            { icon: '📐', name: 'Mathematics', desc: 'Algebra, Calculus, Statistics' },
            { icon: '⚗️', name: 'Chemistry', desc: 'Organic, Inorganic, Physical' },
            { icon: '⚡', name: 'Physics', desc: 'Mechanics, Electricity, Waves' },
            { icon: '📝', name: 'English', desc: 'Grammar, Writing, IELTS' },
            { icon: '💻', name: 'Computer Science', desc: 'Programming, Web Dev, DSA' },
            { icon: '🧬', name: 'Biology', desc: 'Genetics, Ecology, Anatomy' },
          ].map((s) => (
            <Link to="/tutors" key={s.name} className="subject-card">
              <span className="subject-icon">{s.icon}</span>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3>Browse Tutors</h3>
            <p>Find expert tutors by subject, rating, and price</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <h3>Book a Session</h3>
            <p>Choose your preferred date and time slot</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <h3>Start Learning</h3>
            <p>Get personalized attention and ace your exams</p>
          </div>
        </div>
      </div>
    </div>
  );
}
