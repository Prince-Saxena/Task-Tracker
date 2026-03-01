import { useState, useEffect } from "react";

// AddTask Component
export default function AddTask({ onAddTask, editingTask, onCancelEdit, onUpdateTask }) {
  const [formData, setFormData] = useState({
    subject: '',
    title: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Pending',
    notes: '',
    tags: ''
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        subject: editingTask.subject,
        title: editingTask.title,
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
        status: editingTask.status,
        notes: editingTask.notes || '',
        tags: editingTask.tags ? editingTask.tags.join(', ') : ''
      });
    }
  }, [editingTask]);

  const handleSubmit = () => {
    if (!formData.subject || !formData.title || !formData.dueDate) {
      alert('Please fill in all required fields');
      return;
    }

    const taskData = {
      ...formData,
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []
    };

    if (editingTask) {
      onUpdateTask({ ...editingTask, ...taskData });
    } else {
      onAddTask(taskData);
    }
    
    setFormData({
      subject: '',
      title: '',
      dueDate: '',
      priority: 'Medium',
      status: 'Pending',
      notes: '',
      tags: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCancel = () => {
    setFormData({
      subject: '',
      title: '',
      dueDate: '',
      priority: 'Medium',
      status: 'Pending',
      notes: '',
      tags: ''
    });
    onCancelEdit();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h2>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g., Mathematics"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Task Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Complete Chapter 5 exercises"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Due Date *
            </label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Priority
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional notes..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tags (Optional, comma-separated)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., homework, exam, project"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSubmit}
            className="flex-1 bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition-colors font-semibold text-lg"
          >
            {editingTask ? 'Update Task' : 'Add Task'}
          </button>
          {editingTask && (
            <button
              onClick={handleCancel}
              className="px-6 bg-gray-500 text-white py-3 rounded-md hover:bg-gray-600 transition-colors font-semibold text-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}