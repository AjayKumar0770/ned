import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import NewEncounter from './pages/NewEncounter';
import EncounterDetails from './pages/EncounterDetails';
import AuditLog from './pages/AuditLog';
import AdminPanel from './pages/AdminPanel';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/encounter/new" element={<NewEncounter />} />
                <Route path="/encounter/:id" element={<EncounterDetails />} />
                <Route path="/audit" element={<AuditLog />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
