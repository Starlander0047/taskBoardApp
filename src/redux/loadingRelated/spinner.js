import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    loading: false
}

export const taskSlice = createSlice({
    name: "loading",
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true
        },
        removeLoading: (state) => {
            state.loading = false
        }

    }
})

export const {setLoading, removeLoading} = taskSlice.actions
export default taskSlice.reducer