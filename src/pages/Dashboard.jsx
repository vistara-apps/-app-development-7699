import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../contexts/ProjectContext';
import { Plus, Calendar, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { projects, createProject, setCurrentProject } = useProjects();
  const navigate = useNavigate();
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProjectData, setNewProjectData] = useState({
    projectName: '',
    blockchain: 'ethereum',
    tokenDetails: {
      name: '',
      symbol: '',
      totalSupply: '',
      decimals: 18
    }
  });

  const handleCreateProject = () => {
    const project = createProject(newProjectData);
    setCurrentProject(project);
    setShowNewProjectModal(false);
    navigate(`/project/${project.projectId}`);
  };

  const handleProjectClick = (project) => {
    setCurrentProject(project);
    navigate(`/project/${project.projectId}`);
  };

  const stats = [
    { label: 'Active Projects', value: projects.length, icon: TrendingUp, color: 'text-blue-600' },
    { label: 'Completed Tasks', value: '24', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Pending Tasks', value: '8', icon: Clock, color: 'text-yellow-600' },
    { label: 'Days to Launch', value: '45', icon: Calendar, color: 'text-purple-600' },
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-secondary mt-2">Manage your ICO launch projects</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowNewProjectModal(true)}
            className="flex items-center gap-2"
          >
            <Plus size={20} />
            New Project
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Projects Grid */}
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-6">Your Projects</h2>
          
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.projectId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card cursor-pointer hover:shadow-lg transition-shadow duration-200"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-text-primary">{project.projectName}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        project.launchStatus === 'planning' ? 'bg-blue-100 text-blue-600' :
                        project.launchStatus === 'development' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {project.launchStatus}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Blockchain</span>
                        <span className="text-text-primary capitalize">{project.blockchain}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Token Symbol</span>
                        <span className="text-text-primary">{project.tokenDetails?.symbol || 'TBD'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Created</span>
                        <span className="text-text-primary">
                          {new Date(project.creationDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="text-text-secondary mb-4">
                <TrendingUp size={48} className="mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No projects yet</h3>
                <p>Create your first ICO project to get started</p>
              </div>
              <Button
                variant="primary"
                onClick={() => setShowNewProjectModal(true)}
                className="mt-4"
              >
                Create Project
              </Button>
            </div>
          )}
        </div>
      </motion.div>

      {/* New Project Modal */}
      <Modal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        title="Create New ICO Project"
      >
        <div className="space-y-6">
          <Input
            label="Project Name"
            value={newProjectData.projectName}
            onChange={(e) => setNewProjectData(prev => ({ 
              ...prev, 
              projectName: e.target.value 
            }))}
            placeholder="e.g., EcoToken Launch"
          />

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Target Blockchain
            </label>
            <select
              value={newProjectData.blockchain}
              onChange={(e) => setNewProjectData(prev => ({ 
                ...prev, 
                blockchain: e.target.value 
              }))}
              className="input-field"
            >
              <option value="ethereum">Ethereum</option>
              <option value="polygon">Polygon</option>
              <option value="bsc">Binance Smart Chain</option>
              <option value="arbitrum">Arbitrum</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Token Name"
              value={newProjectData.tokenDetails.name}
              onChange={(e) => setNewProjectData(prev => ({ 
                ...prev, 
                tokenDetails: { ...prev.tokenDetails, name: e.target.value }
              }))}
              placeholder="e.g., EcoToken"
            />

            <Input
              label="Token Symbol"
              value={newProjectData.tokenDetails.symbol}
              onChange={(e) => setNewProjectData(prev => ({ 
                ...prev, 
                tokenDetails: { ...prev.tokenDetails, symbol: e.target.value.toUpperCase() }
              }))}
              placeholder="e.g., ECO"
            />
          </div>

          <div className="flex gap-4">
            <Button
              variant="primary"
              onClick={handleCreateProject}
              disabled={!newProjectData.projectName.trim()}
              className="flex-1"
            >
              Create Project
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowNewProjectModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;