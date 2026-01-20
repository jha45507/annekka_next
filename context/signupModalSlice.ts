

import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isOpen:false
}


export const signupModalSlice = createSlice({
    name:"signupModal",
    initialState,
    reducers:{
        openMenu:(state)=>{
            state.isOpen = true;
        },
        closeMenu:(state)=>{
            state.isOpen = false;
        },
        toggleMenu:(state)=>{
            state.isOpen = !state.isOpen;
        }
    }
})



//Slice will create the reducer and action so we have to export both of them
export default signupModalSlice.reducer;

export const {openMenu,closeMenu,toggleMenu} = signupModalSlice.actions;