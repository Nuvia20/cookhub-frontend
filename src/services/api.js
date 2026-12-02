export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const AUTH_API_URL = `${API_URL}/auth`;
const PROFILE_API_URL = `${API_URL}/profile`;
const RECIPES_API_URL = `${API_URL}/recetas`;
const USERS_API_URL = `${API_URL}/usuarios`;

export const assetUrl = (value) => {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  return `${API_URL}${value.startsWith('/') ? '' : '/'}${value}`;
};

const requestJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      success: false,
      error: data.error || data.message || 'No pudimos completar la operación. Intenta nuevamente.',
    };
  }

  return data;
};

export async function getUserById(id) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${USERS_API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error al obtener usuario");
  }

  return res.json();
}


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
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateUserProfile = async (id, data) => {
  try {
    const formData = new FormData();
    formData.append("nombre", data.nombre);
    if (data.foto_perfil) {
      formData.append("foto_perfil", data.foto_perfil); // 👈 archivo
    }

    const response = await fetch(`${API_URL}/usuarios/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // si usas JWT
      },
      body: formData,
    });

    const result = await response.json();
    return result;
  } catch (error) {
    return { success: false, error: "Error de conexión con el servidor" };
  }
};

export const getRecipes = async () => {
  try {
    const data = await requestJson(RECIPES_API_URL, { method: 'GET' });
    if (data && Array.isArray(data.recetas)) {
      return { success: true, recipes: data.recetas };
    }
    if (data && Array.isArray(data.recipes)) {
      return { success: true, recipes: data.recipes };
    }
    return { success: false, recipes: [], error: 'No se pudieron cargar las recetas.' };
  } catch (error) {
    return { success: false, error: error.message, recipes: [] };
  }
};

export const getRecipeCategories = async () => {
  try {
    const data = await requestJson(`${RECIPES_API_URL}/categorias`, { method: "GET" });
    if (data?.success && Array.isArray(data.categorias)) {
      return { success: true, categorias: data.categorias };
    }
    return { success: false, categorias: [], error: "No se pudieron cargar las categorías." };
  } catch (error) {
    return { success: false, categorias: [], error: error.message };
  }
};

export const getRecipesByCategory = async (categoryId) => {
  try {
    const data = await requestJson(`${RECIPES_API_URL}/categorias/${categoryId}/recetas`, {
      method: "GET",
    });
    if (data?.success && Array.isArray(data.recetas)) {
      return { success: true, recetas: data.recetas };
    }
    return { success: false, recetas: [], error: "No se pudieron cargar las recetas por categoría." };
  } catch (error) {
    return { success: false, recetas: [], error: error.message };
  }
};

export const getRecipeById = async (usuarioId, recetaId) => {
  try {
    return await requestJson(`${USERS_API_URL}/${usuarioId}/recetas/${recetaId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const createRecipe = async (formData) => {
  const token = localStorage.getItem('token');
  try {
    return await requestJson(RECIPES_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Editar receta
export async function updateRecipe(usuarioId, recetaId, formData) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${RECIPES_API_URL}/${recetaId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return res.json();
}

// Eliminar receta
export const deleteRecipe = async (recipeId) => {
  try {
    return await requestJson(`${RECIPES_API_URL}/${recipeId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const getUserProfile = async (userId) => {
  const token = localStorage.getItem('token');
  try {
    return await requestJson(`${USERS_API_URL}/${userId}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserRecipes = async (userId) => {
  const token = localStorage.getItem('token');
  try {
    return await requestJson(`${USERS_API_URL}/${userId}/recetas`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch (error) {
    return { success: false, error: error.message, recetas: [] };
  }
};

export const updateUser = async (userId, formData) => {
  const token = localStorage.getItem('token');
  try {
    return await requestJson(`${USERS_API_URL}/${userId}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};
