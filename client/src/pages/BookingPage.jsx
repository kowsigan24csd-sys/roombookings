import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Clock, User, Mail, CheckCircle } from 'lucide-react';
import './BookingPage.css';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    date: '',
    timeSlot: '14:00'
  });

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/rooms/${id}`);
        if (!response.ok) throw new Error('Room not found');
        const data = await response.json();
        setRoom(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: id, ...formData })
      });
      if (response.ok) {
        setSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;
  if (!room) return <div className="error-message">Room not found</div>;

  if (success) {
    return (
      <div className="container booking-success-container">
        <div className="success-card glass-panel">
          <CheckCircle size={64} className="success-icon" />
          <h2>Booking Confirmed!</h2>
          <p>Thank you, {formData.userName}. Your booking for <strong>{room.name}</strong> has been confirmed.</p>
          <div className="success-details">
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Time:</strong> {formData.timeSlot}</p>
          </div>
          <button onClick={() => navigate('/')} className="btn btn-primary mt-4">
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container booking-page">
      <div className="booking-grid">
        <div className="booking-form-container glass-panel">
          <h2 className="booking-title">Complete Your Booking</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="input-group">
              <label><User size={16} /> Full Name</label>
              <input type="text" name="userName" required value={formData.userName} onChange={handleChange} className="input-field" placeholder="John Doe" />
            </div>
            
            <div className="input-group">
              <label><Mail size={16} /> Email Address</label>
              <input type="email" name="userEmail" required value={formData.userEmail} onChange={handleChange} className="input-field" placeholder="john@example.com" />
            </div>

            <div className="input-group">
              <label><CalendarIcon size={16} /> Select Date</label>
              <input type="date" name="date" required value={formData.date} onChange={handleChange} className="input-field" min={new Date().toISOString().split('T')[0]} />
            </div>

            <div className="input-group">
              <label><Clock size={16} /> Arrival Time</label>
              <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} className="input-field">
                <option value="12:00">12:00 PM</option>
                <option value="14:00">02:00 PM</option>
                <option value="16:00">04:00 PM</option>
                <option value="18:00">06:00 PM</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4" disabled={submitting}>
              {submitting ? 'Processing...' : 'Confirm Booking'}
            </button>
          </form>
        </div>

        <div className="booking-summary glass-panel">
          <h3 className="summary-title">Booking Summary</h3>
          <img src={room.imageUrl} alt={room.name} className="summary-image" />
          <div className="summary-details">
            <h4>{room.name}</h4>
            <p className="summary-desc">{room.description}</p>
            <div className="summary-price">
              <span>Total Price</span>
              <strong>${room.price}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
