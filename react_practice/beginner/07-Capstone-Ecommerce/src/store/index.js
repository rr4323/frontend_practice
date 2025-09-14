import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    // We can add other reducers here as the app grows (e.g., auth, products)
  },
});

export default store;
