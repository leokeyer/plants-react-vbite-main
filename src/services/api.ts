import { Plant } from "../types/plant";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchPlants = async (): Promise<Plant[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/plants`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch plants:', error);
    throw error;
  }
};

export const fetchPlantById = async (id: string | number): Promise<Plant> => {
  try {
    const response = await fetch(`${API_BASE_URL}/plants/${id}`);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('植物未找到');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch plant by id:', error);
    throw error;
  }
};