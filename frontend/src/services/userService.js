
const API_URL = 'http://localhost:5000/api/users';

const getToken = () => localStorage.getItem('token');

// Mengambil profil pengguna
export const getProfile = async () => {
  const response = await fetch(`${API_URL}/profile`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil profil');
  }

  localStorage.setItem('user', JSON.stringify(data.user));

  return data.user;
};

// Memperbarui profil pengguna
export const updateProfile = async (profileData) => {
  const response = await fetch(`${API_URL}/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(profileData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal memperbarui profil');
  }

  localStorage.setItem('user', JSON.stringify(data.user));

  return data.user;
};

export const changePassword = async (passwordData) => {
    const response = await fetch(`${API_URL}/change-password`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(passwordData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Gagal mengubah password.');
    }

    return data;
};
