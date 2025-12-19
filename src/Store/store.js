import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/auth/authslice";
import productReducer from "../Products/ProductSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
  },
});
