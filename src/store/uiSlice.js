import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { sidebarOpen: true, preferences: { pageSize: 5 } },
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setPageSize: (state, action) => {
      state.preferences.pageSize = action.payload;
    },
  },
});

export const { toggleSidebar, setPageSize } = uiSlice.actions;
export default uiSlice.reducer;