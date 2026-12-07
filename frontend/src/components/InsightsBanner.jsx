export default function InsightsBanner({ streak = 0, totalSuccessful = 0 }) {
  let title = '🌱 Welcome to Your Habit Garden';
  let text =
    'Plant your first habit seed today. Remember, missing a day never ruins your progress—simply water your plant to continue growing!';

  if (streak >= 5) {
    title = '🔥 Fantastic Consistency!';
    text = `You're currently on a ${streak}-day streak! Consistency is what turns daily habits into second nature.`;
  } else if (totalSuccessful >= 10) {
    title = '🌱 Halfway to Mastery!';
    text = `You have completed ${totalSuccessful} successful days! Your habit garden is blooming with vibrant energy.`;
  } else if (totalSuccessful >= 1) {
    title = '💡 Garden Insight';
    text =
      'You recorded positive momentum today. Small daily waterings bring magnificent long-term blooms!';
  }

  return (
    <div className="insights-banner">
      <div className="insights-icon">💡</div>
      <div className="insights-content">
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}
