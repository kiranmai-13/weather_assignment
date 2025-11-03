import { createSlice } from '@reduxjs/toolkit';

const persisted = JSON.parse(localStorage.getItem('favorites_v1') || '[]');

const slice = createSlice({
  name: 'favorites',
  initialState: persisted,
  reducers: {
    toggleFavorite: (state, action) => {
      const name = action.payload;
      const idx = state.indexOf(name);
      if(idx >= 0) state.splice(idx,1);
      else state.push(name);
      localStorage.setItem('favorites_v1', JSON.stringify(state));
    }
  }
});

export const { toggleFavorite } = slice.actions;
export default slice.reducer;
