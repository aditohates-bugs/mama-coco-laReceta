const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Auth helper functions
export const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('la_receta_token');
  }
  return null;
};

export const setAuthSession = (user, token) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('la_receta_token', token);
    localStorage.setItem('la_receta_user', JSON.stringify(user));
  }
};

export const getCurrentUser = () => {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('la_receta_user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

export const clearAuthSession = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('la_receta_token');
    localStorage.removeItem('la_receta_user');
  }
};

// Generic Fetch Wrapper
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data;
}

// Authentication API
export const authApi = {
  login: async (credentials) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    setAuthSession(data.user, data.token);
    return data;
  },

  register: async (userData) => {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    setAuthSession(data.user, data.token);
    return data;
  },

  getMe: async () => {
    return await apiFetch('/auth/me');
  },

  logout: () => {
    clearAuthSession();
  },
};

// Ingredients API
export const ingredientsApi = {
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return await apiFetch(`/ingredients${query ? `?${query}` : ''}`);
  },

  getById: async (id) => {
    return await apiFetch(`/ingredients/${id}`);
  },

  create: async (data) => {
    return await apiFetch('/ingredients', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id, data) => {
    return await apiFetch(`/ingredients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id) => {
    return await apiFetch(`/ingredients/${id}`, {
      method: 'DELETE',
    });
  },
};

// Recipes API
export const recipesApi = {
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return await apiFetch(`/recipes${query ? `?${query}` : ''}`);
  },

  getById: async (id) => {
    return await apiFetch(`/recipes/${id}`);
  },

  create: async (data) => {
    return await apiFetch('/recipes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id, data) => {
    return await apiFetch(`/recipes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id) => {
    return await apiFetch(`/recipes/${id}`, {
      method: 'DELETE',
    });
  },

  toggleSave: async (id) => {
    return await apiFetch(`/recipes/${id}/save`, {
      method: 'POST',
    });
  },

  getTree: async (id) => {
    return await apiFetch(`/recipes/${id}/tree`);
  },

  getExpandedIngredients: async (id, servings = null) => {
    const query = servings ? `?servings=${servings}` : '';
    return await apiFetch(`/recipes/${id}/ingredients${query}`);
  },

  addComponent: async (id, componentData) => {
    return await apiFetch(`/recipes/${id}/components`, {
      method: 'POST',
      body: JSON.stringify(componentData),
    });
  },

  removeComponent: async (id, componentId) => {
    return await apiFetch(`/recipes/${id}/components/${componentId}`, {
      method: 'DELETE',
    });
  },
};
