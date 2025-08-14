import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: {}
}

export const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        setTask: (state, action) => {
            state.value = action.payload
        }

    }
})

export const {} = taskSlice.actions
export default taskSlice.reducer