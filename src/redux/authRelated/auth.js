import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: false
}

export const taskSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuth: (state) => {
            state.value = true
        },
        removeAuth: (state) => {
            state.value = false
        }

    }
})

export const {setAuth, removeAuth} = taskSlice.actions
export default taskSlice.reducer