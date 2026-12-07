import { MOOD_OPTIONS } from '../utils/habitUtils';

export default function MoodTracker({ selectedMood, onSelectMood }) {
  return (
    <div className="mood-widget">
      <div className="mood-title">
        <span>💭 Today's Mood:</span>
      </div>
      <div className="mood-options">
        {MOOD_OPTIONS.map((mood) => (
          <button
            key={mood.name}
            type="button"
            className={`mood-btn ${selectedMood === mood.name ? 'selected' : ''}`}
            title={mood.title}
            onClick={() => onSelectMood(mood.name)}
          >
            <span>{mood.emoji}</span> {mood.label}
          </button>
        ))}
      </div>
    </div>
  );
}
