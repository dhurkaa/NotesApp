// src/storage/notesStorage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTES_KEY = "@notes-app-notes";

export async function loadNotes() {
  try {
    const json = await AsyncStorage.getItem(NOTES_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.log("Error loading notes", e);
    return [];
  }
}

async function saveNotes(notes) {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (e) {
    console.log("Error saving notes", e);
  }
}

export async function createNote(note) {
  const notes = await loadNotes();
  const updated = [note, ...notes];
  await saveNotes(updated);
  return updated;
}

export async function updateNote(id, partial) {
  const notes = await loadNotes();
  const updated = notes.map((n) =>
    n.id === id ? { ...n, ...partial } : n
  );
  await saveNotes(updated);
  return updated;
}

export async function deleteNote(id) {
  const notes = await loadNotes();
  const updated = notes.filter((n) => n.id !== id);
  await saveNotes(updated);
  return updated;
}
