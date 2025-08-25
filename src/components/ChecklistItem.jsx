import React, { useState } from 'react';
import { Check, Clock, User, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ChecklistItem = ({ task, onUpdate, variant = 'default' }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleStatusChange = () => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    onUpdate(task.taskId, { status: newStatus });
  };

  const isCompleted = variant === 'completed' || task.status === 'completed';

  return (
    <div className={`card transition-all duration-200 ${isCompleted ? 'bg-green-50 border-green-200' : ''}`}>
      <div className="flex items-start gap-4">
        <button
          onClick={handleStatusChange}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompleted 
              ? 'bg-green-500 border-green-500 text-white' 
              : 'border-gray-300 hover:border-primary'
          }`}
        >
          {isCompleted && <Check size={14} />}
        </button>

        <div className="flex-1">
          <h3 
            className={`font-medium cursor-pointer ${
              isCompleted ? 'text-green-700 line-through' : 'text-text-primary'
            }`}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {task.description}
          </h3>

          <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
            {task.assignee && (
              <div className="flex items-center gap-1">
                <User size={14} />
                {task.assignee}
              </div>
            )}
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                {format(new Date(task.dueDate), 'MMM dd, yyyy')}
              </div>
            )}
            <div className="flex items-center gap-1">
              <Clock size={14} />
              {task.status}
            </div>
          </div>

          {isExpanded && task.dependencies && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-text-primary mb-2">Dependencies:</h4>
              <ul className="text-sm text-text-secondary space-y-1">
                {task.dependencies.map((dep, index) => (
                  <li key={index}>• {dep}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChecklistItem;