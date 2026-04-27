import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import RoomsPage from './pages/RoomsPage';
import BookingPage from './pages/BookingPage';

function App() {
  return (
    <Router>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<RoomsPage />} />
          <Route path="/book/:id" element={<BookingPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
