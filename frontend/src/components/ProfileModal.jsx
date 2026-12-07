import { useEffect, useMemo, useState } from 'react';
import { AVATAR_CHOICES, getISOFormatDate } from '../utils/habitUtils';

const DAYS_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function getMoodBarColor(score) {
  if (score === 5) return '#facc15';
  if (score === 4) return '#38bdf8';
  if (score === 3) return '#818cf8';
  if (score === 2) return '#f472b6';
  if (score === 1) return '#c084fc';
  return 'rgba(255,255,255,0.1)';
}

export default function ProfileModal({
  isOpen,
  onClose,
  user,
  quote,
  stats,
  recentMoods,
  logsByHabit,
  onSaveProfile,
}) {
  const [name, setName] = useState(user?.name || 'Preeti');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || '🐻');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      setName(user.name || 'Preeti');
      setSelectedAvatar(user.avatar || '🐻');
    }
  }, [isOpen, user]);

  const { moodBars, taskBars } = useMemo(() => {
    const today = new Date();
    const moodMap = {};
    (recentMoods || []).forEach((m) => {
      moodMap[m.logDate] = m.moodScore;
    });

    const tasksCountMap = {};
    Object.values(logsByHabit || {}).forEach((logs) => {
      (logs || [])
        .filter((l) => l.completed)
        .forEach((l) => {
          tasksCountMap[l.logDate] = (tasksCountMap[l.logDate] || 0) + 1;
        });
    });

    const maxTasks = Math.max(5, ...Object.values(tasksCountMap));
    const moods = [];
    const tasks = [];

    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const iso = getISOFormatDate(d);
      const dayLabel = DAYS_LABELS[(d.getDay() + 6) % 7];

      const score = moodMap[iso] || 0;
      moods.push({
        iso,
        dayLabel,
        score,
        heightPercent: score > 0 ? (score / 5) * 100 : 8,
        color: getMoodBarColor(score),
      });

      const count = tasksCountMap[iso] || 0;
      tasks.push({
        iso,
        dayLabel,
        count,
        heightPercent: count > 0 ? (count / maxTasks) * 100 : 8,
      });
    }

    return { moodBars: moods, taskBars: tasks };
  }, [recentMoods, logsByHabit]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || saving) return;
    setSaving(true);
    await onSaveProfile({ name: name.trim(), avatar: selectedAvatar });
    setSaving(false);
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <h3>🌸 My HabitPlant Profile</h3>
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

        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              margin: '0 auto 0.6rem',
              boxShadow: '0 4px 16px rgba(129, 140, 248, 0.35)',
            }}
          >
            {selectedAvatar}
          </div>
          <h3>{name || user?.name}</h3>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.84rem',
              fontStyle: 'italic',
              marginTop: '0.3rem',
            }}
          >
            "{quote}"
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '0.75rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              flexWrap: 'wrap',
            }}
          >
            <span>
              🌱 Challenge:{' '}
              <strong style={{ color: 'var(--accent)' }}>
                {stats.totalSuccessfulDays} / 21
              </strong>
            </span>
            <span>
              🔥 Current Streak:{' '}
              <strong style={{ color: '#f59e0b' }}>{stats.currentStreak}d</strong>
            </span>
            <span>
              🏆 Best Streak:{' '}
              <strong style={{ color: '#818cf8' }}>{stats.longestStreak} Days</strong>
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: 'var(--bg-card)',
            padding: '1.1rem',
            borderRadius: '16px',
            border: '1px solid var(--border-color)',
            marginBottom: '1.25rem',
          }}
        >
          <h4 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
            ✏️ Edit Display Name & Avatar
          </h4>

          <div className="form-group">
            <label htmlFor="edit-profile-name">Display Name</label>
            <input
              type="text"
              id="edit-profile-name"
              className="form-control"
              placeholder="e.g. Preeti"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Choose Avatar Character</label>
            <div className="avatar-selector-grid">
              {AVATAR_CHOICES.map((item) => (
                <div
                  key={item.emoji}
                  className={`avatar-choice-card ${selectedAvatar === item.emoji ? 'selected' : ''}`}
                  title={item.label}
                  onClick={() => setSelectedAvatar(item.emoji)}
                >
                  <span className="avatar-emoji">{item.emoji}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.65rem', justifyContent: 'center' }}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes ✨'}
          </button>
        </form>

        <div className="profile-graph-box">
          <div className="graph-title">
            <span>📊</span> Mood This Week
          </div>
          <div className="chart-bar-container">
            {moodBars.map((bar) => (
              <div key={bar.iso} className="chart-col">
                <div
                  className="chart-bar"
                  style={{ height: `${bar.heightPercent}%`, background: bar.color }}
                  title={`${bar.iso}: Score ${bar.score}/5`}
                />
                <div className="chart-label">{bar.dayLabel}</div>
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>🌙 Difficult (1)</span>
            <span>☁️ Okay (3)</span>
            <span>🌞 Very Good (5)</span>
          </div>
        </div>

        <div className="profile-graph-box">
          <div className="graph-title">
            <span>📈</span> Habits Completed This Week
          </div>
          <div className="chart-bar-container">
            {taskBars.map((bar) => (
              <div key={bar.iso} className="chart-col">
                <div
                  className="chart-bar"
                  style={{ height: `${bar.heightPercent}%` }}
                  title={`${bar.iso}: ${bar.count} habits completed`}
                />
                <div className="chart-label">
                  {bar.dayLabel} ({bar.count})
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
