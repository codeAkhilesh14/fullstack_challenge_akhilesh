import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/axios.js";
import { updateNote } from "../notes/notesSlice.js";

export const analyzeNote = createAsyncThunk("ai/analyze", async (id, { dispatch }) => {
  const response = await api.post(`/ai/analyze/${id}`);
  dispatch(updateNote.fulfilled(response.data.note, "notes/update", { id }));
  return response.data.result;
});

export const improveNote = createAsyncThunk("ai/improve", async (id, { dispatch }) => {
  const response = await api.post(`/ai/improve/${id}`);
  dispatch(updateNote.fulfilled(response.data.note, "notes/update", { id }));
  return response.data;
});

export const bulletizeNote = createAsyncThunk("ai/bullets", async (id, { dispatch }) => {
  const response = await api.post(`/ai/bullets/${id}`);
  dispatch(updateNote.fulfilled(response.data.note, "notes/update", { id }));
  return response.data;
});

const aiSlice = createSlice({
  name: "ai",
  initialState: {
    loading: false,
    error: null,
    lastResult: null
  },
  reducers: {
    clearAi: (state) => {
      state.error = null;
      state.lastResult = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addMatcher((action) => action.type.startsWith("ai/") && action.type.endsWith("/pending"), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher((action) => action.type.startsWith("ai/") && action.type.endsWith("/fulfilled"), (state, action) => {
        state.loading = false;
        state.lastResult = action.payload;
      })
      .addMatcher((action) => action.type.startsWith("ai/") && action.type.endsWith("/rejected"), (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { clearAi } = aiSlice.actions;
export default aiSlice.reducer;
