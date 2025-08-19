import { configureStore } from "@reduxjs/toolkit";
import taskIndReducer from './taskRelated/taskInd'
import authReducer from './authRelated/auth'
import userReducer from "./userRelated/user";
import loadingReducer from "./loadingRelated/spinner";

export const store = configureStore({
    reducer: {
        taskInd: taskIndReducer,
        auth: authReducer,
        user: userReducer,
        loading: loadingReducer
    },
})