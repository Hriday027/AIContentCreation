import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/ToastContainer';
import AppLayout from './components/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import WorkspacePage from './pages/WorkspacePage';
import DiscoverPage from './pages/DiscoverPage';
import CalendarPage from './pages/CalendarPage';
import LibraryPage from './pages/LibraryPage';
import MemoryPage from './pages/MemoryPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="workspace" element={<WorkspacePage />} />
              <Route path="discover" element={<DiscoverPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="library" element={<LibraryPage />} />
              <Route path="memory" element={<MemoryPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer />
      </AppProvider>
    </MotionConfig>
  );
}
