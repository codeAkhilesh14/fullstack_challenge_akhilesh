import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/axios.js";

export const fetchNotes = createAsyncThunk("notes/fetch", async (params = {}) => {
  const response = await api.get("/notes", { params });
  return response.data.notes;
});

export const createNote = createAsyncThunk("notes/create", async (payload = {}) => {
  const response = await api.post("/notes", payload);
  return response.data.note;
});

export const updateNote = createAsyncThunk("notes/update", async ({ id, data }) => {
  const response = await api.patch(`/notes/${id}`, data);
  return response.data.note;
});

export const deleteNote = createAsyncThunk("notes/delete", async (id) => {
  await api.delete(`/notes/${id}`);
  return id;
});

export const toggleArchive = createAsyncThunk("notes/archive", async ({ id, archived }) => {
  const response = await api.patch(`/notes/${id}/archive`, { archived });
  return response.data.note;
});

export const togglePin = createAsyncThunk("notes/pin", async ({ id, pinned }) => {
  const response = await api.patch(`/notes/${id}/pin`, { pinned });
  return response.data.note;
});

export const toggleShare = createAsyncThunk("notes/share", async ({ id, isPublic }) => {
  const response = await api.post(`/notes/${id}/share`, { isPublic });
  return response.data.note;
});

const upsert = (notes, note) => {
  const index = notes.findIndex((item) => item._id === note._id);
  if (index >= 0) notes[index] = note;
  else notes.unshift(note);
};

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    items: [],
    selectedId: null,
    filters: { search: "", tag: "", category: "", archived: "false", sort: "latest" },
    loading: false,
    saving: false,
    error: null
  },
  reducers: {
    selectNote: (state, action) => {
      state.selectedId = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    optimisticPatchNote: (state, action) => {
      const note = state.items.find((item) => item._id === action.payload.id);
      if (note) Object.assign(note, action.payload.data, { updatedAt: new Date().toISOString() });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        if (!action.payload.some((note) => note._id === state.selectedId)) {
          state.selectedId = action.payload[0]?._id || null;
        }
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.selectedId = action.payload._id;
      })
      .addCase(updateNote.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.saving = false;
        upsert(state.items, action.payload);
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.saving = false;
        state.error = action.error.message;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.items = state.items.filter((note) => note._id !== action.payload);
        if (state.selectedId === action.payload) state.selectedId = state.items[0]?._id || null;
      })
      .addMatcher(
        (action) => ["notes/archive/fulfilled", "notes/pin/fulfilled", "notes/share/fulfilled"].includes(action.type),
        (state, action) => upsert(state.items, action.payload)
      );
  }
});

export const { selectNote, setFilters, optimisticPatchNote } = notesSlice.actions;
export default notesSlice.reducer;
