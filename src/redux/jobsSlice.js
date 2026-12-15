import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchJobs } from "../api";

export const searchJobs = createAsyncThunk('jobs/searchJobs', async (query) => {
    return await fetchJobs({ search: query, limit: 20 });
})

export const searchJobsByCompany = createAsyncThunk('jobs/searchJobsByCompany', async (company) => {
    return await fetchJobs({ company });
})

const jobsSlice = createSlice ({
    name: 'jobs',
    initialState: {
        content: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Gestione stati per searchJobs
            .addCase(searchJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.content = action.payload;
            })
            .addCase(searchJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Errore durante il recupero delle offerte di lavoro.";
            })

            // Gestione stati per searchJobsByCompany
            .addCase(searchJobsByCompany.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchJobsByCompany.fulfilled, (state, action) => {
                state.loading = false;
                state.content = action.payload;
            })
            .addCase(searchJobsByCompany.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Errore durante il recupero delle offerte di lavoro.";
            })
    }
})

export default jobsSlice.reducer;