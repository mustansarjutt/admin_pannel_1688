import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  productId: null,
  productDetails: null,
  imagesCount: null,
  variantsCount: null
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setProductId: (state, action) => {
      state.productId = action.payload;
    },
    setProduct: (state, action) => {
      state.productDetails = action.payload;
    },
    setImagesCount: (state, action) => {
      state.imagesCount = action.payload;
    },
    setVariantsCount: (state, action) => {
      state.variantsCount = action.payload;
    },
    clearAllProductStates: (state) => {
      state.imagesCount = null;
      state.variantsCount = null;
      state.productDetails = null;
      state.productId = null;
    }
  }
});

export const {
  setProduct,
  setProductId,
  setImagesCount,
  setVariantsCount,
  clearAllProductStates
} = productSlice.actions;
export default productSlice.reducer;