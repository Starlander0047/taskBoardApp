import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from './taskRelated/tasks'
import taskReducer from './taskRelated/task'

export const store = configureStore({
    reducer: {
        tasks: tasksReducer,
        task: taskReducer,
    },
})