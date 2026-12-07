import { useState } from 'react';
import { CATEGORIES, HABIT_ICON_CHOICES } from '../utils/habitUtils';

export default function AddHabitModal({ isOpen, onClose, onSubmit }) {
  const [selectedIcon, setSelectedIcon] = useState('🌱');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study');
  const [priority, setPriority] = useState('MEDIUM');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleIconPick = (choice) => {
    setSelectedIcon(choice.icon);
    if (choice.category) {
      setCategory(choice.category);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    const ok = await onSubmit({
      title: `${selectedIcon} ${title.trim()}`,
      category,
      priority,
      description,
    });
    setSubmitting(false);
    if (ok) {
      setSelectedIcon('🌱');
      setTitle('');
      setCategory('Study');
      setPriority('MEDIUM');
      setDescription('');
    }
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
          <h3>🌱 Plant New Habit</h3>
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
            <label>Choose Habit Icon</label>
            <div className="icon-selector-grid">
              {HABIT_ICON_CHOICES.map((choice) => (
                <div
                  key={choice.icon}
                  className={`icon-choice-pill ${selectedIcon === choice.icon ? 'selected' : ''}`}
                  onClick={() => handleIconPick(choice)}
                >
                  <span>{choice.icon}</span> {choice.label}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="habit-title">Habit Title</label>
            <input
              type="text"
              id="habit-title"
              className="form-control"
              placeholder="e.g. Learn Java, Drink Water, Daily Exercise"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="habit-category">Category</label>
            <select
              id="habit-category"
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
            <label htmlFor="habit-priority">Priority Level</label>
            <select
              id="habit-priority"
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
            <label htmlFor="habit-description">Goal / Note (Optional)</label>
            <textarea
              id="habit-description"
              className="form-control"
              rows="2"
              placeholder="e.g. 30 mins each day to nourish my skills"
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
            {submitting ? 'Planting...' : 'Plant in HabitPlant 🌱'}
          </button>
        </form>
      </div>
    </div>
  );
}
