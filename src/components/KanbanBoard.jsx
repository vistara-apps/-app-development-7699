import React from 'react';
import ChecklistItem from './ChecklistItem';

const KanbanBoard = ({ tasks, onUpdateTask }) => {
  const columns = {
    'pending': { title: 'To Do', tasks: tasks.filter(t => t.status === 'pending') },
    'in-progress': { title: 'In Progress', tasks: tasks.filter(t => t.status === 'in-progress') },
    'completed': { title: 'Completed', tasks: tasks.filter(t => t.status === 'completed') },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.entries(columns).map(([columnId, column]) => (
        <div key={columnId} className="space-y-4">
          <h3 className="font-semibold text-text-primary flex items-center justify-between">
            {column.title}
            <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
              {column.tasks.length}
            </span>
          </h3>
          
          <div className="space-y-3">
            {column.tasks.map((task) => (
              <ChecklistItem
                key={task.taskId}
                task={task}
                onUpdate={onUpdateTask}
                variant={columnId === 'completed' ? 'completed' : 'default'}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;