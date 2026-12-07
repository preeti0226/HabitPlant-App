import { getTimeAwareGreeting } from '../utils/habitUtils';

export default function GardenHero({ userName, quote, onRefreshQuote, onOpenAddModal }) {
  return (
    <div className="garden-hero">
      <div className="greeting-text">
        <h3>{getTimeAwareGreeting(userName)}</h3>
        <p className="daily-quote-text">"{quote}"</p>
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRefreshQuote}
          title="Get another inspiring quote"
        >
          ✨ New Quote
        </button>
        <button type="button" className="btn btn-primary" onClick={onOpenAddModal}>
          + Plant New Habit
        </button>
      </div>
    </div>
  );
}
