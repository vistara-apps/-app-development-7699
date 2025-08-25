import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    if (user) {
      // Simulate loading projects from database
      const mockProjects = [
        {
          projectId: '1',
          userId: user.userId,
          projectName: 'EcoToken Launch',
          blockchain: 'ethereum',
          tokenDetails: {
            name: 'EcoToken',
            symbol: 'ECO',
            totalSupply: '1000000',
            decimals: 18
          },
          launchStatus: 'planning',
          creationDate: new Date().toISOString()
        }
      ];
      setProjects(mockProjects);
    }
  }, [user]);

  const createProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: user.userId,
      ...projectData,
      launchStatus: 'planning',
      creationDate: new Date().toISOString()
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(prev => 
      prev.map(p => p.projectId === projectId ? { ...p, ...updates } : p)
    );
  };

  const value = {
    projects,
    currentProject,
    setCurrentProject,
    createProject,
    updateProject
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};