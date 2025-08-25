import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useProjects } from '../contexts/ProjectContext';
import KanbanBoard from '../components/KanbanBoard';
import ChecklistItem from '../components/ChecklistItem';
import { Calendar, Users, Target, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const { id } = useParams();
  const { projects, setCurrentProject, updateProject } = useProjects();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState('kanban'); // 'kanban' or 'list'

  useEffect(() => {
    const foundProject = projects.find(p => p.projectId === id);
    if (foundProject) {
      setProject(foundProject);
      setCurrentProject(foundProject);
      
      // Mock tasks based on workflow template
      const mockTasks = [
        {
          taskId: '1',
          projectId: id,
          description: 'Define tokenomics and distribution model',
          assignee: 'John Doe',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'pending',
          dependencies: []
        },
        {
          taskId: '2',
          projectId: id,
          description: 'Legal compliance review',
          assignee: 'Jane Smith',
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'in-progress',
          dependencies: ['Define tokenomics']
        },
        {
          taskId: '3',
          projectId: id,
          description: 'Smart contract development',
          assignee: 'Mike Johnson',
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'pending',
          dependencies: ['Legal compliance review']
        },
        {
          taskId: '4',
          projectId: id,
          description: 'Whitepaper creation',
          assignee: 'Sarah Wilson',
          dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'completed',
          dependencies: []
        }
      ];
      setTasks(mockTasks);
    }
  }, [id, projects, setCurrentProject]);

  const handleUpdateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.taskId === taskId ? { ...task, ...updates } : task
    ));
  };

  const getProgressPercentage = () => {
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    return tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
  };

  if (!project) {
    return (
      <div className="container py-8">
        <div className="text-center">Project not found</div>
      </div>
    );
  }

  const stats = [
    { label: 'Progress', value: `${getProgressPercentage()}%`, icon: Target },
    { label: 'Total Tasks', value: tasks.length, icon: CheckCircle },
    { label: 'Team Members', value: '4', icon: Users },
    { label: 'Days Remaining', value: '45', icon: Calendar },
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Project Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">{project.projectName}</h1>
              <p className="text-text-secondary mt-2">
                {project.tokenDetails?.name} ({project.tokenDetails?.symbol}) on {project.blockchain}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 text-sm rounded-full ${
                project.launchStatus === 'planning' ? 'bg-blue-100 text-blue-600' :
                project.launchStatus === 'development' ? 'bg-yellow-100 text-yellow-600' :
                'bg-green-100 text-green-600'
              }`}>
                {project.launchStatus}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${getProgressPercentage()}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Stats */}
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
                <div className="p-3 rounded-lg bg-primary bg-opacity-10 text-primary">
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

        {/* View Toggle */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">Project Workflow</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setView('kanban')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === 'kanban' 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-text-secondary hover:text-text-primary'
              }`}
            >
              Kanban
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === 'list' 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-text-secondary hover:text-text-primary'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Tasks */}
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {view === 'kanban' ? (
            <KanbanBoard tasks={tasks} onUpdateTask={handleUpdateTask} />
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <ChecklistItem
                  key={task.taskId}
                  task={task}
                  onUpdate={handleUpdateTask}
                />
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;