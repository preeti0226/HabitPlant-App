const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

function getAuthToken() {
  return localStorage.getItem('habitplant_token');
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (response.status === 401 && !path.startsWith('/users/login')) {
    localStorage.removeItem('habitplant_token');
    localStorage.removeItem('habitplant_user');
    localStorage.removeItem('habitforge_user');
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return { ok: response.ok, status: response.status, data: null };
  }

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  return { ok: response.ok, status: response.status, data };
}

export const api = {
  // Auth & User Profile
  register(name, email, password) {
    return request('/users/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  login(email, password) {
    return request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  updateUserProfile(userId, { name, avatar }) {
    return request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ name, avatar }),
    });
  },

  // Habits & Check-ins
  getHabitsByUser(userId) {
    return request(`/habits/user/${userId}`);
  },

  createHabit(userId, habit) {
    return request(`/habits/user/${userId}`, {
      method: 'POST',
      body: JSON.stringify(habit),
    });
  },

  updateHabit(habitId, habit) {
    return request(`/habits/${habitId}`, {
      method: 'PUT',
      body: JSON.stringify(habit),
    });
  },

  deleteHabit(habitId) {
    return request(`/habits/${habitId}`, {
      method: 'DELETE',
    });
  },

  getHabitLogs(habitId) {
    return request(`/habits/${habitId}/logs`);
  },

  toggleTodayCheckIn(habitId) {
    return request(`/habits/${habitId}/checkin/today`, {
      method: 'POST',
    });
  },

  // Moods
  getRecentMoods(userId, days = 7) {
    return request(`/moods/user/${userId}/recent?days=${days}`);
  },

  logMood(userId, moodName, logDate) {
    return request(`/moods/user/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ moodName, logDate }),
    });
  },
};
