import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        user: null,
        isAuthChecked: false 
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthChecked = true; 
        },
        setAuthChecked: (state) => {
            state.isAuthChecked = true;
        }
    }
});

export const { setLoading, setUser, setAuthChecked } = authSlice.actions;
export default authSlice.reducer;