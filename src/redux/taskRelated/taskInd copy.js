import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: -1
}

export const taskSlice = createSlice({
    name: "taskInd",
    initialState,
    reducers: {
        setTaskInd: (state, action) => {
            state.value = action.payload
        }

    }
})

export const {setTaskInd} = taskSlice.actions
export default taskSlice.reducer