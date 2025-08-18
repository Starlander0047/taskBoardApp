import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: -1
}

export const taskSlice = createSlice({
    name: "taskInd",
    initialState,
    reducers: {
        defaultTaskInd: (state) => {
            state.value = -1
        },
        setTaskInd: (state, action) => {
            state.value = action.payload
        }

    }
})

export const {defaultTaskInd, setTaskInd} = taskSlice.actions
export default taskSlice.reducer