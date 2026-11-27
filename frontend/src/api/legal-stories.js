const API_BASE_URL = 'http://localhost:5000/api/legal-stories';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const getAllStories = async () => {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil daftar legal stories');
  }

  return data;
};

export const getStoryByTheme = async (theme) => {
  const response = await fetch(`${API_BASE_URL}/${theme}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil detail cerita');
  }

  return data;
};

export const getUserProgress = async () => {
  const response = await fetch(`${API_BASE_URL}/progress/me`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil progress user');
  }

  return data;
};

export const getStoryProgress = async (theme) => {
  const response = await fetch(`${API_BASE_URL}/progress/${theme}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil progress cerita');
  }

  return data;
};

export const saveStoryProgress = async ({ theme, lastScene, isCompleted = false }) => {
  const response = await fetch(`${API_BASE_URL}/progress`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      theme,
      last_scene: lastScene,
      is_completed: isCompleted,
    }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal menyimpan progress cerita');
  }

  return data;
};

export const resetStoryProgress = async (theme) => {
  const response = await fetch(`${API_BASE_URL}/progress/${theme}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mereset progress cerita');
  }

  return data;
};
