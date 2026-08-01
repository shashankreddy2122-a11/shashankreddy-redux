import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://6a6486e4b30b52361e1b18d2.mockapi.io/users";

// GET Users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await axios.get(API_URL);
    return response.data;
  }
);
// POST User
export const addUser = createAsyncThunk(
  "users/addUser",
  async (user) => {
    const response = await axios.post(API_URL, user);
    return response.data;
  }
);
// PUT User
export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (user) => {
    const response = await axios.put(`${API_URL}/${user.id}`, user);
    return response.data;
  }
);

// DELETE User
export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

const userSlice = createSlice({
  name: "users",

  initialState: {
    users: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // GET Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.users = state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        );
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(
        (user) => user.id !== action.payload
        );
      });
    },
});

export default userSlice.reducer;