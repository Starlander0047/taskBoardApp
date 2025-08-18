import { configureStore } from "@reduxjs/toolkit";
import taskIndReducer from './taskRelated/taskInd'
import authReducer from './authRelated/auth'
import userReducer from "./userRelated/user";

export const store = configureStore({
    reducer: {
        taskInd: taskIndReducer,
        auth: authReducer,
        user: userReducer
    },
})