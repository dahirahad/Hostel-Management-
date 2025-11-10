import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Rooms from './pages/Rooms';
import Students from './pages/Students';
import Notifications from './pages/Notifications';
import Reviews from './pages/Reviews';
import Requests from './pages/Requests';
import Account from './pages/Account';

/**
 * Main App component with React Router setup
 * Handles all routing and provides the main layout wrapper
 */
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Layout>
          <Routes>
            {/* Default route redirects to rooms */}
            <Route path="/" element={<Rooms />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/students" element={<Students />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
