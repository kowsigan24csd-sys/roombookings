import { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import './RoomsPage.css';

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/rooms');
        if (!response.ok) throw new Error('Failed to fetch rooms');
        const data = await response.json();
        setRooms(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="container rooms-page">
      <div className="page-header">
        <h1 className="page-title">Discover Your Perfect Stay</h1>
        <p className="page-subtitle">Experience luxury and comfort in our handpicked selection of premium rooms.</p>
      </div>
      
      <div className="rooms-grid">
        {rooms.map((room) => (
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    </div>
  );
};

export default RoomsPage;
