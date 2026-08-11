const API_URL = 'http://localhost:4000/auth';

export const registerUser = async (data) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error('Error en la petición');
    }

    return await response.json();
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginUser = async (data) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error('Error en login');
    }
    

    return await response.json();
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const getProfile = async () => {
  const token = localStorage.getItem('token');
  try {
    const response = await fetch('http://localhost:4000/profile', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: error.message };
  }
};
