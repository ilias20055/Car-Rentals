import { configureStore } from "@reduxjs/toolkit";
import VoitureReducer from './voitureSlice'
import ShopSlice from "./CardShopSlice";

export const VoitureStore=configureStore({
    reducer:{
        voiture:VoitureReducer,
        shop:ShopSlice
    }
})