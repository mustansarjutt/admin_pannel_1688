import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/productSlice";
import tempReducer from "../features/tempSlice";
import authReducer from "../features/authSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    temp: tempReducer,
    auth: authReducer
  }
});