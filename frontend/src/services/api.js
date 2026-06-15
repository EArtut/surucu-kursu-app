// Tüm backend çağrıları buradan yönetilir

const API_BASE_URL = 'http://localhost:5000/api';

export const checkBackendStatus = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/ping`);
    const data = await response.json();
    return data.message;
  } catch (error) {
    throw new Error('Backend is offline');
  }
};
