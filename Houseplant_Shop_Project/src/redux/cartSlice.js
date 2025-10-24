
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, name, price } = action.payload;
      if (!state.items[id]) {
        state.items[id] = { id, name, price, quantity: 1 };
      } else {
        state.items[id].quantity += 1;
      }
      state.totalQuantity += 1;
      state.totalPrice += price;
    },
    incrementItem: (state, action) => {
      const id = action.payload;
      state.items[id].quantity += 1;
      state.totalQuantity += 1;
      state.totalPrice += state.items[id].price;
    },
    decrementItem: (state, action) => {
      const id = action.payload;
      if (state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
        state.totalQuantity -= 1;
        state.totalPrice -= state.items[id].price;
      }
    },
    deleteItem: (state, action) => {
      const id = action.payload;
      state.totalQuantity -= state.items[id].quantity;
      state.totalPrice -= state.items[id].price * state.items[id].quantity;
      delete state.items[id];
    },
  },
});

export const { addItem, incrementItem, decrementItem, deleteItem } = cartSlice.actions;
export default cartSlice.reducer;
