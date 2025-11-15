import { createSlice } from '@reduxjs/toolkit';

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    notes: [],
  },
  reducers: {
    addNote: (state, action) => {
      state.notes.unshift(action.payload);
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter(note => note.id !== action.payload);
    },
    clearNotes: (state) => {
      state.notes = [];
    },
  },
});

export const { addNote, deleteNote, clearNotes } = notesSlice.actions;
export default notesSlice.reducer;
