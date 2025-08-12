import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from './taskRelated/tasks'

export const store = configureStore({
    reducer: {
        tasks: tasksReducer
    },
})