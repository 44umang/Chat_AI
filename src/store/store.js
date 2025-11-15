import { configureStore } from '@reduxjs/toolkit';
import chatReducer from './chatSlice.js';
import notesReducer from './notesSlice.js';

export const store = configureStore({
  reducer: {
    chat: chatReducer,
    notes: notesReducer,
  },
});
