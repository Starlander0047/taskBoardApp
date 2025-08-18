import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from './taskRelated/tasks'
import taskReducer from './taskRelated/task'
import taskIndReducer from './taskRelated/taskInd'
import authReducer from './auth/auth'

export const store = configureStore({
    reducer: {
        tasks: tasksReducer,
        task: taskReducer, // Do something of it
        taskInd: taskIndReducer,
        auth: authReducer
    },
})