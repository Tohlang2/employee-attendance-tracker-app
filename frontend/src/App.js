import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AttendanceForm from './pages/AttendanceForm';
import AttendanceDashboard from './pages/AttendanceDashboard';
import './App.css';

// Create router with future flags
const createRouter = () => (
  <Router
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}
  >
    <div className="App">
      <header className="app-header">
        <h1>Employee Attendance Tracker</h1>
        <nav>
          <a href="/form">Mark Attendance</a>
          <a href="/dashboard">View Dashboard</a>
        </nav>
      </header>
      
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/form" replace />} />
          <Route path="/form" element={<AttendanceForm />} />
          <Route path="/dashboard" element={<AttendanceDashboard />} />
        </Routes>
      </main>

      <Footer />
    </div>
  </Router>
);

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Employee Attendance Tracker</h3>
          <p>Streamlining HR operations with efficient attendance management</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/form">Mark Attendance</a></li>
            <li><a href="/dashboard">View Records</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: hr@company.com</p>
          <p>Phone: (555) 123-4567</p>
        </div>
        
        <div className="footer-section">
          <h4>Developed By</h4>
          <p>Student Project</p>
          <p>Lab Test Application</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Employee Attendance Tracker. All rights reserved.</p>
      </div>
    </footer>
  );
};

function App() {
  return createRouter();
}

export default App;