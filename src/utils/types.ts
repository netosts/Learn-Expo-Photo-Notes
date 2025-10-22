/**
 * Represents a photo note with image and caption
 */
export interface PhotoNote {
  id: string;
  uri: string;
  caption: string;
  timestamp: number;
}

/**
 * Storage key for AsyncStorage
 */
export const STORAGE_KEY = "@photo_notes";
