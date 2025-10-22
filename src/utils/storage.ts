import AsyncStorage from "@react-native-async-storage/async-storage";
import { PhotoNote, STORAGE_KEY } from "./types";

/**
 * Retrieves all photo notes from AsyncStorage
 */
export const getPhotoNotes = async (): Promise<PhotoNote[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error loading photo notes:", error);
    return [];
  }
};

/**
 * Saves a new photo note to AsyncStorage
 */
export const savePhotoNote = async (photoNote: PhotoNote): Promise<void> => {
  try {
    const existingNotes = await getPhotoNotes();
    const updatedNotes = [photoNote, ...existingNotes];
    const jsonValue = JSON.stringify(updatedNotes);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error saving photo note:", error);
    throw error;
  }
};

/**
 * Deletes a photo note by ID
 */
export const deletePhotoNote = async (id: string): Promise<void> => {
  try {
    const existingNotes = await getPhotoNotes();
    const updatedNotes = existingNotes.filter((note) => note.id !== id);
    const jsonValue = JSON.stringify(updatedNotes);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error deleting photo note:", error);
    throw error;
  }
};

/**
 * Clears all photo notes
 */
export const clearAllPhotoNotes = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing photo notes:", error);
    throw error;
  }
};
