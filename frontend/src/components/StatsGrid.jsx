export default function StatsGrid({
  activeHabits,
  totalSuccessfulDays,
  currentStreak,
  longestStreak,
  avgProgress,
}) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon">🌱</div>
        <div className="stat-info">
          <h4>Growing Habits</h4>
          <div className="value">{activeHabits}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">💧</div>
        <div className="stat-info">
          <h4>Successful Days</h4>
          <div className="value">{totalSuccessfulDays}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🔥</div>
        <div className="stat-info">
          <h4>Current Streak</h4>
          <div className="value">{currentStreak} Days</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">✨</div>
        <div className="stat-info">
          <h4>Longest Streak</h4>
          <div className="value">{longestStreak} Days</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🌸</div>
        <div className="stat-info">
          <h4>Plant Bloom</h4>
          <div className="value">{avgProgress}%</div>
        </div>
      </div>
    </div>
  );
}
