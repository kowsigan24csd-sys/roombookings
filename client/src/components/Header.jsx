import { Link } from 'react-router-dom';
import { Home, Calendar } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="container header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">✨</span>
          <span className="title-gradient">LuxeStay</span>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            <Home size={18} />
            <span>Rooms</span>
          </Link>
          <a href="#" className="nav-link">
            <Calendar size={18} />
            <span>My Bookings</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
