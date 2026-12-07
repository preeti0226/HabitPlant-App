export default function AchievementsModal({
  isOpen,
  onClose,
  totalCheckins,
  bestStreak,
  masteredHabits,
}) {
  if (!isOpen) return null;

  const badges = [
    {
      id: 'first-habit',
      icon: '🌱',
      title: 'First Step',
      desc: 'Completed your first successful day',
      unlocked: totalCheckins >= 1,
    },
    {
      id: 'growing',
      icon: '🍃',
      title: 'Growing',
      desc: 'Completed 5 successful days',
      unlocked: totalCheckins >= 5,
    },
    {
      id: 'blooming',
      icon: '🌷',
      title: 'Blooming',
      desc: 'Completed 10 successful days',
      unlocked: totalCheckins >= 10,
    },
    {
      id: 'full-bloom',
      icon: '🌸',
      title: 'In Full Bloom',
      desc: 'Completed 21 successful days!',
      unlocked: totalCheckins >= 21,
    },
    {
      id: 'master',
      icon: '🌳',
      title: 'Habit Master',
      desc: 'Mastered multiple challenges',
      unlocked: masteredHabits >= 3,
    },
    {
      id: 'consistency',
      icon: '🔥',
      title: 'Consistency Star',
      desc: 'Maintained a long streak',
      unlocked: bestStreak >= 7,
    },
  ];

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '550px' }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <h3>🎀 Badges & Milestones</h3>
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

        <div className="achievements-grid">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`achievement-card ${badge.unlocked ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">{badge.icon}</div>
              <h4>{badge.title}</h4>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
