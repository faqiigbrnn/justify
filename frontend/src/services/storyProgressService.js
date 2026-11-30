
const API_URL = 'http://localhost:5000/api/story-progress';

const getToken = () => localStorage.getItem('token');

// Mengambil seluruh progres cerita pengguna
export const getStoryProgress = async () => {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil progres cerita');
  }

  return data.progress;
};

// Menyimpan atau memperbarui progres cerita
export const updateStoryProgress = async (progressData) => {
  const response = await fetch(API_URL, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(progressData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal menyimpan progres cerita');
  }

  return data.progress;
};
