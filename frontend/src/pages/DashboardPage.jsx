import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import AchievementsModal from '../components/AchievementsModal';
import AddHabitModal from '../components/AddHabitModal';
import EditHabitModal from '../components/EditHabitModal';
import GardenHero from '../components/GardenHero';
import HabitCard from '../components/HabitCard';
import InsightsBanner from '../components/InsightsBanner';
import MoodTracker from '../components/MoodTracker';
import Navbar from '../components/Navbar';
import ProfileModal from '../components/ProfileModal';
import StatsGrid from '../components/StatsGrid';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import {
  CATEGORIES,
  HABIT_QUOTES,
  calculateHabitMetrics,
  getISOFormatDate,
} from '../utils/habitUtils';

export default function DashboardPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [habits, setHabits] = useState([]);
  const [logsByHabit, setLogsByHabit] = useState({});
  const [recentMoods, setRecentMoods] = useState([]);
  const [selectedMood, setSelectedMood] = useState('');
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const [quote, setQuote] = useState(
    () => HABIT_QUOTES[Math.floor(Math.random() * HABIT_QUOTES.length)]
  );

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, icon = '💧') => {
    setToast({ message, icon });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const loadDashboardData = useCallback(async () => {
    if (!user?.id) return;
    try {
      const [habitsRes, moodsRes] = await Promise.all([
        api.getHabitsByUser(user.id),
        api.getRecentMoods(user.id, 7),
      ]);

      if (habitsRes.status === 401 || moodsRes.status === 401) {
        logout();
        navigate('/login');
        return;
      }

      if (habitsRes.ok && Array.isArray(habitsRes.data)) {
        setHabits(habitsRes.data);
        const logEntries = await Promise.all(
          habitsRes.data.map(async (habit) => {
            const logsRes = await api.getHabitLogs(habit.id);
            return [habit.id, logsRes.ok && Array.isArray(logsRes.data) ? logsRes.data : []];
          })
        );
        setLogsByHabit(Object.fromEntries(logEntries));
      }

      if (moodsRes.ok && Array.isArray(moodsRes.data)) {
        setRecentMoods(moodsRes.data);
        const todayISO = getISOFormatDate(new Date());
        const todayMood = moodsRes.data.find((m) => m.logDate === todayISO);
        if (todayMood) {
          setSelectedMood(todayMood.moodName);
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const todayObj = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const filteredHabits = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return habits.filter((h) => {
      const matchesSearch =
        h.title.toLowerCase().includes(q) ||
        (h.description && h.description.toLowerCase().includes(q));
      const matchesCategory = categoryFilter === 'ALL' || h.category === categoryFilter;
      const matchesPriority = priorityFilter === 'ALL' || h.priority === priorityFilter;
      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [habits, searchQuery, categoryFilter, priorityFilter]);

  const { metricsByHabit, summaryStats } = useMemo(() => {
    const map = {};
    let totalSuccessfulDays = 0;
    let totalProgressSum = 0;
    let longestStreak = 0;
    let currentStreak = 0;
    let masteredCount = 0;

    habits.forEach((habit) => {
      const metrics = calculateHabitMetrics(logsByHabit[habit.id] || [], todayObj);
      map[habit.id] = metrics;

      totalSuccessfulDays += metrics.successfulDaysCount;
      totalProgressSum += metrics.progressPercent;
      if (metrics.successfulDaysCount >= 21) masteredCount += 1;
      if (metrics.currentStreak > currentStreak) currentStreak = metrics.currentStreak;
      if (metrics.longestStreak > longestStreak) longestStreak = metrics.longestStreak;
    });

    const avgProgress = habits.length > 0 ? Math.round(totalProgressSum / habits.length) : 0;

    return {
      metricsByHabit: map,
      summaryStats: {
        activeHabits: habits.length,
        totalSuccessfulDays,
        currentStreak,
        longestStreak,
        avgProgress,
        masteredCount,
      },
    };
  }, [habits, logsByHabit, todayObj]);

  const handleRefreshQuote = () => {
    let next = quote;
    while (next === quote && HABIT_QUOTES.length > 1) {
      next = HABIT_QUOTES[Math.floor(Math.random() * HABIT_QUOTES.length)];
    }
    setQuote(next);
    showToast('Fresh inspiration for your garden! ✨', '💭');
  };

  const handleSelectMood = async (moodName) => {
    setSelectedMood(moodName);
    const todayISO = getISOFormatDate(new Date());
    try {
      const res = await api.logMood(user.id, moodName, todayISO);
      if (res.ok) {
        showToast(`Garden mood recorded: ${moodName}!`, '💭');
        const moodsRes = await api.getRecentMoods(user.id, 7);
        if (moodsRes.ok && Array.isArray(moodsRes.data)) {
          setRecentMoods(moodsRes.data);
        }
      }
    } catch (err) {
      console.error('Error logging mood:', err);
    }
  };

  const handleCreateHabit = async (payload) => {
    try {
      const res = await api.createHabit(user.id, payload);
      if (res.ok) {
        setIsAddOpen(false);
        await loadDashboardData();
        showToast('New habit seed planted! Complete 21 successful days to grow your tree. 🌱', '🌱');
        return true;
      }
      if (res.data?.error?.includes('User not found')) {
        alert('Your session has expired. Please Register or Log In again.');
        logout();
        navigate('/login');
      } else {
        alert(res.data?.error || 'Failed to add habit.');
      }
    } catch (err) {
      console.error('Error adding habit:', err);
    }
    return false;
  };

  const handleUpdateHabit = async (habitId, payload) => {
    try {
      const res = await api.updateHabit(habitId, payload);
      if (res.ok) {
        setEditingHabit(null);
        await loadDashboardData();
        showToast('Habit updated successfully! ✨', '✏️');
      } else {
        alert(res.data?.error || 'Failed to update habit.');
      }
    } catch (err) {
      console.error('Error updating habit:', err);
    }
  };

  const handleDeleteHabit = async (habitId) => {
    if (!window.confirm('Are you sure you want to remove this habit from your garden?')) return;
    try {
      const res = await api.deleteHabit(habitId);
      if (res.ok) {
        showToast('Habit removed from garden.', '🗑️');
        await loadDashboardData();
      }
    } catch (err) {
      console.error('Delete habit failed:', err);
    }
  };

  const handleToggleToday = async (habitId) => {
    try {
      const res = await api.toggleTodayCheckIn(habitId);
      if (res.ok) {
        showToast('Habit watered & daily milestone recorded! 💧', '💧');
        await loadDashboardData();
      } else {
        showToast(res.data?.error || 'Check-in failed.', '⚠️');
      }
    } catch (err) {
      console.error('Watering check-in failed:', err);
    }
  };

  const handleSaveProfile = async ({ name, avatar }) => {
    try {
      const res = await api.updateUserProfile(user.id, { name, avatar });
      if (res.ok && res.data) {
        updateUser(res.data);
        setIsProfileOpen(false);
        showToast(`Profile updated to ${avatar} ${res.data.name}! ✨`, '🌸');
      } else {
        alert(res.data?.error || 'Failed to update profile.');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Could not connect to server to update profile.');
    }
  };

  return (
    <>
      <Navbar
        variant="dashboard"
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
      />

      <Toast toast={toast} />

      <main className="dashboard-container">
        <GardenHero
          userName={user?.name}
          quote={quote}
          onRefreshQuote={handleRefreshQuote}
          onOpenAddModal={() => setIsAddOpen(true)}
        />

        <InsightsBanner
          streak={summaryStats.currentStreak}
          totalSuccessful={summaryStats.totalSuccessfulDays}
        />

        <MoodTracker selectedMood={selectedMood} onSelectMood={handleSelectMood} />

        <StatsGrid
          activeHabits={summaryStats.activeHabits}
          totalSuccessfulDays={summaryStats.totalSuccessfulDays}
          currentStreak={summaryStats.currentStreak}
          longestStreak={summaryStats.longestStreak}
          avgProgress={summaryStats.avgProgress}
        />

        <div className="filter-bar">
          <input
            type="text"
            className="form-control search-input"
            placeholder="🔍 Search habits in HabitPlant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            className="form-control"
            style={{ width: 'auto' }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">🌸 All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            style={{ width: 'auto' }}
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="ALL">🎯 All Priorities</option>
            <option value="HIGH">🔴 High Priority</option>
            <option value="MEDIUM">🟡 Medium Priority</option>
            <option value="LOW">🟢 Low Priority</option>
          </select>
        </div>

        {loading ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem',
              color: 'var(--text-muted)',
            }}
          >
            🌱 Loading your HabitPlant garden...
          </div>
        ) : filteredHabits.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3.5rem 2rem',
              background: 'var(--bg-card)',
              borderRadius: 'var(--card-radius)',
              border: '1px dashed var(--border-color)',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.8rem' }}>🌱</div>
            <h3>Your HabitPlant is Ready to Grow</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Plant your first habit seed today. Complete 21 successful days to grow your master
              tree!
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsAddOpen(true)}
            >
              + Plant Your First Seed
            </button>
          </div>
        ) : (
          <div>
            {filteredHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                metrics={
                  metricsByHabit[habit.id] || calculateHabitMetrics([], todayObj)
                }
                todayObj={todayObj}
                onToggleToday={handleToggleToday}
                onEdit={(h) => setEditingHabit(h)}
                onDelete={handleDeleteHabit}
                onFutureClick={() =>
                  showToast("You can only complete today's habit. Come back tomorrow! 🌱", '🔒')
                }
              />
            ))}
          </div>
        )}
      </main>

      <AddHabitModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleCreateHabit}
      />

      <EditHabitModal
        habit={editingHabit}
        onClose={() => setEditingHabit(null)}
        onSubmit={handleUpdateHabit}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
        quote={quote}
        stats={summaryStats}
        recentMoods={recentMoods}
        logsByHabit={logsByHabit}
        onSaveProfile={handleSaveProfile}
      />

      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        totalCheckins={summaryStats.totalSuccessfulDays}
        bestStreak={summaryStats.longestStreak}
        masteredHabits={summaryStats.masteredCount}
      />
    </>
  );
}
