import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FlightsPage from './pages/FlightsPage';
import DashboardPage from './pages/DashboardPage';
import BookingPage from './pages/BookingPage';
import HelpPage from './pages/HelpPage';
import HelpModal from './components/HelpModal/HelpModal';
import ContactModal from './components/ContactModal/ContactModal';
import InfoModal from './components/InfoModal/InfoModal';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import { ToastProvider } from './components/Toast/ToastContext';

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/flights" element={<FlightsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/help" element={<HelpPage />} />
            </Routes>

            {/* Floating Modals globally accessible */}
            <HelpModal />
            <ContactModal />
            <InfoModal />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  );
}

