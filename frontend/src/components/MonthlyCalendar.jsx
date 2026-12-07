import { getISOFormatDate } from '../utils/habitUtils';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MonthlyCalendar({
  habitId,
  startDateStr,
  completedDateSet,
  todayObj,
  onToggleToday,
  onFutureClick,
}) {
  const year = todayObj.getFullYear();
  const month = todayObj.getMonth();
  const monthTitle = `${MONTH_NAMES[month]} ${year}`;

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startingCol = (firstDayOfMonth + 6) % 7;
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

  const habitStartDate = startDateStr ? new Date(startDateStr) : new Date(year, month, 1);
  habitStartDate.setHours(0, 0, 0, 0);

  const emptyCells = Array.from({ length: startingCol }, (_, i) => (
    <div key={`empty-${i}`} className="cal-day-cell empty" />
  ));

  const dayCells = [];
  for (let d = 1; d <= totalDaysInMonth; d += 1) {
    const dateObj = new Date(year, month, d);
    dateObj.setHours(0, 0, 0, 0);
    const dateISO = getISOFormatDate(dateObj);

    if (dateObj > todayObj) {
      dayCells.push(
        <div
          key={dateISO}
          className="cal-day-cell future"
          onClick={onFutureClick}
          title={`${dateISO} - Future Date (Locked)`}
        >
          <span>{d}</span>
        </div>
      );
    } else if (dateObj.getTime() === todayObj.getTime()) {
      const isDone = completedDateSet.has(dateISO);
      dayCells.push(
        <div
          key={dateISO}
          className={`cal-day-cell today ${isDone ? 'completed' : ''}`}
          onClick={() => onToggleToday(habitId)}
          title={`Today (${dateISO}) - Click to complete`}
        >
          <span>{d}</span>
        </div>
      );
    } else if (dateObj >= habitStartDate) {
      const isDone = completedDateSet.has(dateISO);
      dayCells.push(
        <div
          key={dateISO}
          className={`cal-day-cell ${isDone ? 'completed' : 'missed'}`}
          title={`${dateISO}: ${isDone ? 'Completed' : 'Missed'}`}
        >
          <span>{d}</span>
        </div>
      );
    } else {
      dayCells.push(
        <div key={dateISO} className="cal-day-cell" style={{ opacity: 0.35 }} title={dateISO}>
          <span>{d}</span>
        </div>
      );
    }
  }

  return (
    <div className="calendar-box">
      <div className="calendar-header">
        <span>📅 {monthTitle}</span>
        <div className="cal-legend">
          <div className="legend-item">
            <span className="legend-dot completed" /> Completed
          </div>
          <div className="legend-item">
            <span className="legend-dot missed" /> Missed
          </div>
          <div className="legend-item">
            <span className="legend-dot today" /> Today
          </div>
          <div className="legend-item">
            <span className="legend-dot future" /> Future
          </div>
        </div>
      </div>

      <div className="calendar-weekdays">
        {WEEKDAYS.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="calendar-days-grid">
        {emptyCells}
        {dayCells}
      </div>
    </div>
  );
}
