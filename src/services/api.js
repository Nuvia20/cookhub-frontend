const AUTH_API_URL = 'http://localhost:4000/auth';
const PROFILE_API_URL = 'http://localhost:4000/profile';
const RECIPES_API_URL = 'http://localhost:4000/api/recipes';

const requestJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      success: false,
      error: data.error || data.message || 'Error en la petición',
    };
  }

  return data;
};

export const registerUser = async (data) => {
  try {
    return await requestJson(`${AUTH_API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginUser = async (data) => {
  try {
    return await requestJson(`${AUTH_API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const getProfile = async () => {
  const token = localStorage.getItem('token');
  try {
    return await requestJson(PROFILE_API_URL, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getRecipes = async () => {
  try {
    return await requestJson(RECIPES_API_URL);
  } catch (error) {
    return { success: false, error: error.message, recipes: [] };
  }
};

export const createRecipe = async (data) => {
  const token = localStorage.getItem('token');

  try {
    return await requestJson(RECIPES_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};
