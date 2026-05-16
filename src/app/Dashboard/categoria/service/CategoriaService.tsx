const API_URL = import.meta.env.VITE_API_URL;

const getHeaders = () => {
  const token = sessionStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
};

export const categoriaService = {
  async fetchAll() {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias`, {
      method: 'GET',
      headers: getHeaders(),
    });
    
    if (!response.ok) throw new Error('Error fetching categorias');
    const result = await response.json();
    return result.data;
  },
  
  async delete(id: string) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    
    if (!response.ok) throw new Error('Error al eliminar la categoría');
    return true;
  },
  
  async update(id: string, name: string) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ name })
    });
    
    if (!response.ok) throw new Error('Error al actualizar categoría');
    return true;
  },
  
  async create(name: string, subcategorias: { name: string }[]) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, subcategorias }),
    });
    
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || 'Error al agregar la categoría');
    }
    return true;
  },
  
  async createSubcategoria(categoryId: string, name: string) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias/${categoryId}/subcategorias`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name })
    });
    
    if (!response.ok) throw new Error('Error al crear subcategoría');
    return true;
  },
  
  async updateSubcategoria(categoryId: string, oldName: string, newName: string) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias/${categoryId}/subcategorias`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ oldName, newName }),
    });
    
    if (!response.ok) throw new Error('Error al actualizar subcategoría');
    return true;
  },
  
  async deleteSubcategoria(categoryId: string, name: string) {
    const response = await fetch(`${API_URL}/c/api/api/v1/categorias/${categoryId}/subcategorias`, {
      method: 'DELETE',
      headers: getHeaders(),
      body: JSON.stringify({ name })
    });
    
    if (!response.ok) throw new Error('Error al eliminar subcategoría');
    return true;
  }
};