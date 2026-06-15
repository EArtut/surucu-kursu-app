import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LiveTracking from './pages/LiveTracking';
import SessionReview from './pages/SessionReview';
import Students from './pages/Students';
import Instructors from './pages/Instructors';
import Videos from './pages/Videos';
import Vehicles from './pages/Vehicles';
import Communications from './pages/Communications';
import { checkBackendStatus } from './services/api';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...');

  useEffect(() => {
    checkBackendStatus()
      .then(message => setBackendStatus(message))
      .catch(err => setBackendStatus(err.message));
  }, []);

  return (
    <BrowserRouter>
      {/* Backend connection indicator */}
      <div className={`fixed bottom-4 right-4 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg z-50 ${backendStatus.includes('offline') ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
        Backend API: {backendStatus}
      </div>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="live" element={<LiveTracking />} />
          <Route path="students" element={<Students />} />
          <Route path="instructors" element={<Instructors />} />
          <Route path="videos" element={<Videos />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="communications" element={<Communications />} />
          <Route path="review" element={<SessionReview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
