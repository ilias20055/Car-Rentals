import { createSlice } from "@reduxjs/toolkit";
import Dacia_Logan from '../images/DaciaLogan.png'
import Peugeot from '../images/Pefot308.png'
import Range from '../images/RangeRover.png'
const VoitureSlice=createSlice({
    name:'voiture',
    initialState:{
        voitures:[
            {id:'v1',Marque:'Dacia_logan',TypeCarburant:'Diesel',PrixLocation:'200,000',image:Dacia_Logan,stock:10},
            {id:'v2',Marque:'Pefot308',TypeCarburant:'Essence',PrixLocation:'250,000',image:Peugeot,stock:8},
            {id:'v3',Marque:'RangeRover',TypeCarburant:'Diesel',PrixLocation:'550,000',image:Range,stock:5},
        ]
    },
    reducers:{
        addVoiture:(state,action)=>{
            state.voitures.push(action.payload)
        },
        updateVoiture:(state,action)=>{
            state.voitures=state.voitures.map((e)=>e.id===action.payload.id?{...e,...action.payload} :e)
        },
        deleteVoiture:(state,action)=>{
            state.voitures= state.voitures.filter(e=>e.Marque!==action.payload.Marque)
        }
    }
})
export default VoitureSlice.reducer
export const {addVoiture,updateVoiture,deleteVoiture}=VoitureSlice.actions