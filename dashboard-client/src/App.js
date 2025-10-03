import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Bookings from './components/Bookings';
import Workers from './components/Workers';
import Visitors from './components/Visitors';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/workers" element={<Workers />} />
              <Route path="/visitors" element={<Visitors />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
