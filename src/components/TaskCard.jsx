// TaskCard Component
function TaskCard({ task, onUpdateStatus, onDelete, onEdit }) {
  const priorityColors = {
    Low: 'bg-green-100 text-green-800 border-green-300',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    High: 'bg-red-100 text-red-800 border-red-300'
  };

  const statusColors = {
    Pending: 'bg-gray-100 text-gray-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    Completed: 'bg-green-100 text-green-800'
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilDue(task.dueDate);
  const isOverdue = daysLeft < 0 && task.status !== 'Completed';
  const isDueSoon = daysLeft >= 0 && daysLeft <= 3 && task.status !== 'Completed';

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
      isOverdue ? 'border-red-500' : isDueSoon ? 'border-yellow-500' : 'border-blue-500'
    } hover:shadow-lg transition-shadow`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{task.title}</h3>
          <p className="text-gray-600 text-sm mb-2">{task.subject}</p>
          {task.notes && (
            <p className="text-gray-500 text-xs italic">{task.notes}</p>
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="mb-4 space-y-1">
        <p className="text-sm text-gray-500">
          <span className="font-semibold">Due:</span> {formatDate(task.dueDate)}
        </p>
        {isOverdue && (
          <p className="text-xs text-red-600 font-semibold">⚠️ Overdue by {Math.abs(daysLeft)} days</p>
        )}
        {isDueSoon && !isOverdue && (
          <p className="text-xs text-yellow-600 font-semibold">⏰ Due in {daysLeft} day(s)</p>
        )}
        {task.tags && task.tags.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {task.tags.map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between items-center gap-2">
        <select
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value)}
          className={`px-3 py-1 rounded-md text-sm font-medium ${statusColors[task.status]} border-none cursor-pointer flex-1`}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard