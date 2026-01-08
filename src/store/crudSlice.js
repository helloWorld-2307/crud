import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Mathematics',
      gender: 'male',
      contact: '1234567890',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Science',
      gender: 'female',
      contact: '0987654321',
    },
  ],
  nextId: 3,
};

const crudSlice = createSlice({
  name: 'crud',
  initialState,
  reducers: {
    addUser: (state, action) => {
      const newUser = {
        ...action.payload,
        id: state.nextId,
      };
      state.users.push(newUser);
      state.nextId += 1;
    },
    updateUser: (state, action) => {
      const { id, ...updatedData } = action.payload;
      const index = state.users.findIndex((user) => user.id === id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...updatedData };
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
  },
});

export const { addUser, updateUser, deleteUser } = crudSlice.actions;
export default crudSlice.reducer;

