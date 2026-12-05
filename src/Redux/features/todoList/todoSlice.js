import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// link: https://redux.js.org/usage/writing-logic-thunks
// async thunk data fetch from api
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000)); //setTimeout for 2 sec 
  const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=9");
  const data = await response.json();
  return data;
});

const initialState = {
  todos: [],
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state ) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;
