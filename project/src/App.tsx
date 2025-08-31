import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import TrainersPage from './pages/TrainersPage';
import TrainerDetailPage from './pages/TrainerDetailPage';
import TransformationsPage from './pages/TransformationsPage';
import GymsPage from './pages/GymsPage';
import PricingPage from './pages/PricingPage';
import PaymentPage from './pages/PaymentPage';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
            <Route path="/trainer/:id" element={<TrainerDetailPage />} />
            <Route path="/transformations" element={<TransformationsPage />} />
            <Route path="/gyms" element={<GymsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/payment" element={<PaymentPage />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;