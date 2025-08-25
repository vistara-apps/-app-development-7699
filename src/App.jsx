import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProjectProvider } from './contexts/ProjectContext';
import AppHeader from './components/AppHeader';
import SidebarNav from './components/SidebarNav';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';
import TokenDeployment from './pages/TokenDeployment';
import Services from './pages/Services';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <Router>
          <div className="min-h-screen bg-bg">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/*" element={
                <ProtectedRoute>
                  <div className="flex h-screen">
                    <SidebarNav />
                    <div className="flex-1 flex flex-col overflow-hidden">
                      <AppHeader />
                      <main className="flex-1 overflow-auto">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/project/:id" element={<ProjectDetails />} />
                          <Route path="/project/:id/deploy" element={<TokenDeployment />} />
                          <Route path="/project/:id/services" element={<Services />} />
                        </Routes>
                      </main>
                    </div>
                  </div>
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </ProjectProvider>
    </AuthProvider>
  );
}

export default App;