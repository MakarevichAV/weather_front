import {createSlice} from "@reduxjs/toolkit";

const weatherSlice = createSlice({
    name: "message",
    initialState: 'Enter city name',
    reducers: {
        setMessage: (state, action) => {
            return action.payload;
        }
    }
})

export const {setMessage} = weatherSlice.actions;
export default weatherSlice.reducer;