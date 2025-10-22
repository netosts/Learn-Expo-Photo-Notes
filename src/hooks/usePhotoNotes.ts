import { useCallback, useEffect, useState } from "react";
import {
  deletePhotoNote,
  getPhotoNotes,
  savePhotoNote,
} from "../utils/storage";
import { PhotoNote } from "../utils/types";

/**
 * Custom hook for managing photo notes
 */
export const usePhotoNotes = () => {
  const [photoNotes, setPhotoNotes] = useState<PhotoNote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load photo notes on mount
  const loadPhotoNotes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const notes = await getPhotoNotes();
      setPhotoNotes(notes);
    } catch (err) {
      setError("Failed to load photo notes");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load notes on mount
  useEffect(() => {
    loadPhotoNotes();
  }, [loadPhotoNotes]);

  // Add a new photo note
  const addPhotoNote = useCallback(async (uri: string, caption: string) => {
    try {
      const newNote: PhotoNote = {
        id: Date.now().toString(),
        uri,
        caption,
        timestamp: Date.now(),
      };

      await savePhotoNote(newNote);
      setPhotoNotes((prev) => [newNote, ...prev]);
      return newNote;
    } catch (err) {
      setError("Failed to save photo note");
      console.error(err);
      throw err;
    }
  }, []);

  // Remove a photo note
  const removePhotoNote = useCallback(async (id: string) => {
    try {
      await deletePhotoNote(id);
      setPhotoNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      setError("Failed to delete photo note");
      console.error(err);
      throw err;
    }
  }, []);

  return {
    photoNotes,
    isLoading,
    error,
    addPhotoNote,
    removePhotoNote,
    refreshPhotoNotes: loadPhotoNotes,
  };
};
