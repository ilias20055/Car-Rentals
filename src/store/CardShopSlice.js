import { createSlice } from "@reduxjs/toolkit";

const ShopSlice = createSlice({
    name: 'shop',
    initialState: {
        items: []
    },
    reducers: {
        addShop: (state, action) => {
            const exists = state.items.find(item => item.id === action.payload.id);
            if (exists) {
                if (exists.stock <= 0) return;
                exists.quantity += 1
                exists.stock -=1
            } else {
                state.items.push({ ...action.payload, quantity: 1 ,stock: action.payload.stock - 1})
                
            }
        },
        deleteShop: (state, action) => {
            const exists = state.items.find(item => item.id === action.payload.id)
            if (exists) {
                if (exists.quantity > 1) {
                    exists.quantity -= 1
                    exists.stock +=1
                } else {
                    state.items = state.items.filter(item => item.id !== action.payload.id)
                    exists.stock +=1
                }
            }
        },
        deleteAll:(state,action)=>{
            state.items = state.items.filter(e => e.id !== action.payload.id)
        }
    }
})

export default ShopSlice.reducer
export const { addShop, deleteShop, deleteAll } = ShopSlice.actions
