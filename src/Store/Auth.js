import { createSlice } from "@reduxjs/toolkit";

const authslice = createSlice({
    name:'auth',
    initialState:{  isloggedIn : false ,role:"user"},
    reducers:{
        login(state,action){
                state.isloggedIn = true
        },
        logout(state,action){
            state.isloggedIn = false;
        },
        changerole(state,action){
                  const role = action.payload;
                  state.role = role;
        }
    }
})


export const { login,logout,changerole } = authslice.actions;
export default authslice.reducer;