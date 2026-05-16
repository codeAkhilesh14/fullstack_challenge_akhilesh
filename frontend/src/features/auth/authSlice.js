import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/axios.js";

const storedUser = localStorage.getItem("peblo_user");
const storedToken = localStorage.getItem("peblo_token");

export const signup = createAsyncThunk("auth/signup", async (payload) => {
  const response = await api.post("/auth/signup", payload);
  return response.data;
});

export const login = createAsyncThunk("auth/login", async (payload) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
});

export const logout = createAsyncThunk("auth/logout", async () => {
  await api.post("/auth/logout");
});

export const fetchMe = createAsyncThunk("auth/me", async () => {
  const response = await api.get("/auth/me");
  return response.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser ? JSON.parse(storedUser) : null,
    token: storedToken || null,
    loading: false,
    bootstrapping: Boolean(storedToken),
    error: null
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.bootstrapping = false;
      state.error = action.error.message;
    };
    const authenticated = (state, action) => {
      state.loading = false;
      state.bootstrapping = false;
      state.user = action.payload.user;
      state.token = action.payload.token || state.token;
      if (state.token) localStorage.setItem("peblo_token", state.token);
      localStorage.setItem("peblo_user", JSON.stringify(state.user));
    };

    builder
      .addCase(signup.pending, pending)
      .addCase(signup.fulfilled, authenticated)
      .addCase(signup.rejected, rejected)
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, authenticated)
      .addCase(login.rejected, rejected)
      .addCase(fetchMe.pending, (state) => {
        state.bootstrapping = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.bootstrapping = false;
        state.user = action.payload.user;
        localStorage.setItem("peblo_user", JSON.stringify(state.user));
      })
      .addCase(fetchMe.rejected, (state) => {
        state.bootstrapping = false;
        state.user = null;
        state.token = null;
        localStorage.removeItem("peblo_user");
        localStorage.removeItem("peblo_token");
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.loading = false;
        localStorage.removeItem("peblo_user");
        localStorage.removeItem("peblo_token");
      });
  }
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
