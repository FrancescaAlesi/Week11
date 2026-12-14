import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
    name: "favourites",
    initialState: {
        content: [],
    },
    reducers: {
        addToFavourites: (state, action) => {
            if (!state.content.includes(action.payload)) {
                state.content.push(action.payload);
            }
        },
        removeFromFavourites: (state, action) => {
            state.content = state.content.filter(
                (company) => company !== action.payload
            );
        },
    },
});

export const { addToFavourites, removeFromFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;