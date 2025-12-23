import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoginScreen from './components/LoginScreen';
import RideSummaryScreen from './components/RideSummaryScreen';
import HomeScreen from './components/HomeScreen';
import WelcomeScreen from './components/WelcomeScreen';
import ScheduleRideScreen from './components/ScheduleRideScreen';
import SettingsScreen from './components/SettingsScreen';
import SelectDriverScreen from './components/SelectDriverScreen';
import LiveRideScreen from './components/LiveRideScreen';

function App() {
  return (
    <Router>
      <div className="p-4 bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Navigation</h1>
        <nav className="flex flex-wrap gap-4">
          <Link to="/" className="text-blue-500 hover:underline">Welcome</Link>
          <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
          <Link to="/home" className="text-blue-500 hover:underline">Home</Link>
          <Link to="/ride-summary" className="text-blue-500 hover:underline">Ride Summary</Link>
          <Link to="/schedule-ride" className="text-blue-500 hover:underline">Schedule Ride</Link>
          <Link to="/settings" className="text-blue-500 hover:underline">Settings</Link>
          <Link to="/select-driver" className="text-blue-500 hover:underline">Select Driver</Link>
          <Link to="/live-ride" className="text-blue-500 hover:underline">Live Ride</Link>
        </nav>
      </div>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/ride-summary" element={<RideSummaryScreen />} />
        <Route path="/schedule-ride" element={<ScheduleRideScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="/select-driver" element={<SelectDriverScreen />} />
        <Route path="/live-ride" element={<LiveRideScreen />} />
      </Routes>
    </Router>
  );
}

export default App;