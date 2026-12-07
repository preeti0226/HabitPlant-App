import { useEffect, useState } from 'react';
import { CATEGORIES } from '../utils/habitUtils';

export default function EditHabitModal({ habit, onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study');
  const [priority, setPriority] = useState('MEDIUM');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (habit) {
      setTitle(habit.title || '');
      setCategory(habit.category || 'Study');
      setPriority(habit.priority || 'MEDIUM');
      setDescription(habit.description || '');
    }
  }, [habit]);

  if (!habit) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    await onSubmit(habit.id, {
      title: title.trim(),
      category,
      priority,
      description,
    });
    setSubmitting(false);
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <h3>✏️ Edit Habit</h3>
          <button
            type="button"
            className="close-modal-btn"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '1.5rem',
              cursor: 'pointer',
            }}
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="edit-habit-title">Habit Title</label>
            <input
              type="text"
              id="edit-habit-title"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-habit-category">Category</label>
            <select
              id="edit-habit-category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-habit-priority">Priority Level</label>
            <select
              id="edit-habit-priority"
              className="form-control"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="HIGH">🔴 High Priority</option>
              <option value="MEDIUM">🟡 Medium Priority</option>
              <option value="LOW">🟢 Low Priority</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-habit-description">Description</label>
            <textarea
              id="edit-habit-description"
              className="form-control"
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', marginTop: '0.75rem', justifyContent: 'center' }}
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Changes ✨'}
          </button>
        </form>
      </div>
    </div>
  );
}
