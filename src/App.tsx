import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProtectedRoute } from './components/ProtectedRoute';

// 1. מייבאים את העמודים החדשים שיצרנו
import { CvPage } from './pages/CvPage';
import { ExpertisePage } from './pages/ExpertisePage';

// דאשבורד זמני - אפשר גם אותו להעביר לקומפוננטה נפרדת בהמשך
const Dashboard = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748' }}>ברוכים הבאים למערכת!</h1>
    <p style={{ color: '#718096' }}>בחרו בעמוד קורות החיים או המיילים מהתפריט למעלה כדי להתחיל.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* 2. חיברנו את הרכיבים האמיתיים לנתיבים */}
          <Route path="/cv" element={<CvPage />} />
          <Route path="/expertise" element={<ExpertisePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;