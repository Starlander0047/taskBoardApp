import { createSlice } from "@reduxjs/toolkit"
const lsKey = "users"

const initialState = {
    userInd: -1,
    user: {}
}

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload.user
            state.userInd = action.payload.userInd
        },
        addTask: (state, action) => {
            const userInd = state.userInd
            state.user.tasks.push(action.payload)

            const users = JSON.parse(localStorage.getItem(lsKey))
            users[userInd].tasks = state.user.tasks
            localStorage.setItem(lsKey, JSON.stringify(users))
        },
        deleteTask: (state, action) => {
            const userInd = state.userInd
            state.user.tasks.splice(action.payload, 1)

            const users = JSON.parse(localStorage.getItem(lsKey))
            users[userInd].tasks = state.user.tasks
            localStorage.setItem(lsKey, JSON.stringify(users))
        },
        editTask: (state, action) => {
            const userInd = state.userInd
            const newTitle = action.payload.title
            const newValue = action.payload.value
            const taskInd = action.payload.taskInd

            const users = JSON.parse(localStorage.getItem(lsKey))
            users[userInd].tasks[taskInd].title = newTitle
            users[userInd].tasks[taskInd].value = newValue

            state.user = users[userInd]
            localStorage.setItem(lsKey, JSON.stringify(users))
        },
        assignTask: (state, action) => {
            const userInd = state.userInd
            const names = action.payload.names
            const taskInd = action.payload.taskInd

            const users = JSON.parse(localStorage.getItem(lsKey))
            users[userInd].tasks[taskInd].assigned = names

            state.user = users[userInd]
            localStorage.setItem(lsKey, JSON.stringify(users))
        },
        editStatus: (state, action) => {
            const userInd = state.userInd
            const status = action.payload.status
            const taskInd = action.payload.taskInd

            state.user.tasks[taskInd].status = status

            const users = JSON.parse(localStorage.getItem(lsKey))
            users[userInd].tasks[taskInd].status = status
            localStorage.setItem(lsKey, JSON.stringify(users))
        }

    }
})

export const { setUser, addTask, deleteTask, editTask, assignTask, editStatus } = userSlice.actions
export default userSlice.reducer