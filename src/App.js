import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles/globals.css';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import StudentProfile from './pages/StudentProfile';
import RegistrationForm from './pages/RegistrationForm';
import ReRegistrationForm from './pages/ReRegistrationForm';
import DocumentManagement from './pages/DocumentManagement';
import DefenseRequest from './pages/DefenseRequest';
import Publications from './pages/Publications';
import Conferences from './pages/Conferences';
import TrainingHours from './pages/TrainingHours';
import JuryManagement from './pages/JuryManagement';
import Prerequisites from './pages/Prerequisites';
import DirectorDashboard from './pages/DirectorDashboard';
import DirectorReview from './pages/DirectorReview';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminCampaigns from './pages/AdminCampaigns';
import AdminReports from './pages/AdminReports';
import Notifications from './pages/Notifications';
import History from './pages/History';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/registration" element={<RegistrationForm />} />
        <Route path="/student/re-registration" element={<ReRegistrationForm />} />
        <Route path="/student/documents" element={<DocumentManagement />} />
        <Route path="/student/defense" element={<DefenseRequest />} />
        <Route path="/student/publications" element={<Publications />} />
        <Route path="/student/conferences" element={<Conferences />} />
        <Route path="/student/training" element={<TrainingHours />} />
        <Route path="/student/jury" element={<JuryManagement />} />
        <Route path="/student/prerequisites" element={<Prerequisites />} />
        <Route path="/student/notifications" element={<Notifications />} />
        <Route path="/student/history" element={<History />} />
        <Route path="/director/dashboard" element={<DirectorDashboard />} />
        <Route path="/director/review" element={<DirectorReview />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/campaigns" element={<AdminCampaigns />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;