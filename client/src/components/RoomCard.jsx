import { Link } from 'react-router-dom';
import { Users, Wifi, Coffee } from 'lucide-react';
import './RoomCard.css';

const RoomCard = ({ room }) => {
  return (
    <div className="room-card glass-panel">
      <div className="room-image-container">
        <img src={room.imageUrl} alt={room.name} className="room-image" />
        <div className="room-price">
          <span className="price-amount">${room.price}</span>
          <span className="price-period">/night</span>
        </div>
      </div>
      <div className="room-content">
        <h3 className="room-title">{room.name}</h3>
        <p className="room-description">{room.description}</p>
        
        <div className="room-features">
          <div className="feature">
            <Users size={16} />
            <span>Up to {room.capacity} Guests</span>
          </div>
          {room.amenities.slice(0, 2).map((amenity, index) => (
            <div className="feature" key={index}>
              <span className="feature-dot"></span>
              <span>{amenity}</span>
            </div>
          ))}
        </div>
        
        <div className="room-actions">
          <Link to={`/book/${room._id}`} className="btn btn-primary w-full">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
