import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api';

export interface Menu {
  id: string;
  name: string;
  parent_id: string | null;
  depth?: number;
  children?: Menu[];
}

export interface CreateMenuDto {
  name: string;
  parent_id: string | null;
}

export const menuService = {
  getMenus: async (): Promise<Menu[]> => {
    const response = await axios.get(`${API_URL}/menus`);
    return response.data;
  },

  getMenu: async (id: string): Promise<Menu> => {
    const response = await axios.get(`${API_URL}/menus/${id}`);
    return response.data;
  },

  createMenu: async (data: CreateMenuDto): Promise<Menu> => {
    const response = await axios.post(`${API_URL}/menus`, data);
    return response.data;
  },

  updateMenu: async (id: string, name: string): Promise<Menu> => {
    const response = await axios.put(`${API_URL}/menus/${id}`, { name });
    return response.data;
  },

  deleteMenu: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/menus/${id}`);
  }
};
