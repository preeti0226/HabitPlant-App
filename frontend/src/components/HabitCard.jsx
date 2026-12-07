import MonthlyCalendar from './MonthlyCalendar';
import { getCategoryIcon, getPlantGrowthStage } from '../utils/habitUtils';

export default function HabitCard({
  habit,
  metrics,
  todayObj,
  onToggleToday,
  onEdit,
  onDelete,
  onFutureClick,
}) {
  const {
    successfulDaysCount,
    completedDateSet,
    isWateredToday,
    currentStreak,
    longestStreak,
    progressPercent,
    remainingDays,
  } = metrics;

  const plantStage = getPlantGrowthStage(successfulDaysCount, 21);

  return (
    <div className="habit-card">
      <div className="habit-card-header">
        <div>
          <div
            style={{
              display: 'flex',
              gap: '0.45rem',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
            }}
          >
            <span className="habit-category">
              {getCategoryIcon(habit.category)} {habit.category || 'General'}
            </span>

            {habit.priority === 'HIGH' ? (
              <span className="priority-badge badge-priority-high">🔴 High</span>
            ) : habit.priority === 'LOW' ? (
              <span className="priority-badge badge-priority-low">🟢 Low</span>
            ) : (
              <span className="priority-badge badge-priority-medium">🟡 Medium</span>
            )}

            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#f59e0b' }}>
              🔥 {currentStreak}d Streak
            </span>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              (Best: {longestStreak}d)
            </span>
          </div>

          <h3 className="habit-title">{habit.title}</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {habit.description || 'No description added'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
          <button
            type="button"
            className={isWateredToday ? 'btn btn-watered' : 'btn btn-water'}
            onClick={() => onToggleToday(habit.id)}
          >
            {isWateredToday ? '✅ Watered Today' : '💧 Water Today'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
            onClick={() => onEdit(habit)}
            title="Edit Habit"
          >
            ✏️
          </button>
          <button
            type="button"
            className="btn btn-danger"
            style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
            onClick={() => onDelete(habit.id)}
            title="Delete Habit"
          >
            🗑️
          </button>
        </div>
      </div>

      {successfulDaysCount >= 21 && (
        <div className="mastery-banner">
          <span style={{ fontSize: '1.5rem' }}>🌸</span>
          <div>
            <div>21 / 21 DAYS COMPLETE!</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>
              Your habit has fully blossomed into a 21-Day Master Tree! 🎉
            </div>
          </div>
        </div>
      )}

      <div className="plant-evolution-box">
        <div className="plant-avatar-frame">
          <img src={plantStage.img} alt={plantStage.title} className="plant-avatar-img" />
        </div>
        <div className="plant-info">
          <h4>{plantStage.title}</h4>
          <p>{plantStage.desc}</p>
          <div>
            <span className="plant-stage-pill">{plantStage.badge}</span>
            <span className={`water-status-pill ${isWateredToday ? 'watered' : 'resting'}`}>
              {isWateredToday
                ? '💧 Watered Today & Flourishing'
                : '🍃 Resting (Water today to grow!)'}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.82rem',
          fontWeight: 600,
          marginTop: '0.85rem',
          flexWrap: 'wrap',
          gap: '0.4rem',
        }}
      >
        <span>🌱 21 Successful Days Progress</span>
        <span style={{ color: 'var(--accent)' }}>
          {successfulDaysCount} / 21 Days ({progressPercent}%) •{' '}
          {remainingDays > 0 ? `${remainingDays} days remaining` : 'Mastered!'}
        </span>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <MonthlyCalendar
        habitId={habit.id}
        startDateStr={habit.startDate}
        completedDateSet={completedDateSet}
        todayObj={todayObj}
        onToggleToday={onToggleToday}
        onFutureClick={onFutureClick}
      />
    </div>
  );
}
