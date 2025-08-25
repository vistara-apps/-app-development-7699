import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, FolderOpen, Rocket, Shield, BarChart3 } from 'lucide-react';
import { useProjects } from '../contexts/ProjectContext';

const SidebarNav = () => {
  const { projects, currentProject } = useProjects();
  const location = useLocation();

  const navItems = [
    { to: '/', icon: Home, label: 'Dashboard' },
  ];

  const projectNavItems = currentProject ? [
    { to: `/project/${currentProject.projectId}`, icon: FolderOpen, label: 'Project Overview' },
    { to: `/project/${currentProject.projectId}/deploy`, icon: Rocket, label: 'Token Deployment' },
    { to: `/project/${currentProject.projectId}/services`, icon: Shield, label: 'Services & Audits' },
  ] : [];

  return (
    <nav className="w-64 bg-surface border-r border-gray-200 h-full">
      <div className="p-6">
        <div className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                }`
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </div>

        {currentProject && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              Current Project
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-text-primary">{currentProject.projectName}</h4>
              <p className="text-sm text-text-secondary capitalize">{currentProject.launchStatus}</p>
            </div>
            
            <div className="space-y-2">
              {projectNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`
                  }
                >
                  <item.icon size={20} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              All Projects
            </h3>
            <div className="space-y-2">
              {projects.map((project) => (
                <NavLink
                  key={project.projectId}
                  to={`/project/${project.projectId}`}
                  className="block px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {project.projectName}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default SidebarNav;