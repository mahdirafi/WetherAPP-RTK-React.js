import { configureStore } from '@reduxjs/toolkit';
// import todoReducer from './features/todoList/todoSlice';  
import { createLogger } from 'redux-logger';
import weatherReducer from '../Redux/features/weather/weatherSlice';
 
 
//  create a logger middleware
const logger = createLogger()
 

const store = configureStore({
  reducer: {
    // todos: todoReducer,
    weather: weatherReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

export default store;