import { createSlice } from "@reduxjs/toolkit";
const lsKey = "userList"

// Setting initial value from local storage of browser
const initialState = {
    userList: [],
    id: 0,
}
let ret = localStorage.getItem(lsKey)
if (!!ret) {
    ret = JSON.parse(ret)
    initialState.userList = ret.userList
    initialState.id = ret.id
}

function getUserInd(state) {
    const userID = parseInt(sessionStorage.getItem("authToken"))
    const userInd = state.userList.findIndex(user => user.id === userID)
    return userInd
}

export const tasksSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.id += 1
            const userID = state.id

            const user = action.payload
            user.id = userID
            state.userList.push(user)
            localStorage.setItem(lsKey, JSON.stringify(state))
        },
        addTask: (state, action) => {
            const userInd = getUserInd(state);
            state.userList[userInd].tasks.push(action.payload)
            localStorage.setItem(lsKey, JSON.stringify(state))
        },
        deleteTask: (state, action) => {
            const userInd = getUserInd(state);
            state.userList[userInd].tasks.splice(action.payload, 1)
            localStorage.setItem(lsKey, JSON.stringify(state))
        },
        editTask: (state, action) => {
            const newTitle = action.payload.title
            const newValue = action.payload.value
            const taskInd = action.payload.taskInd

            const userInd = getUserInd(state);
            state.userList[userInd].tasks[taskInd].title = newTitle
            state.userList[userInd].tasks[taskInd].value = newValue
            localStorage.setItem(lsKey, JSON.stringify(state))
        },
        assignTask: (state, action) => {
            const names = action.payload.names
            const taskInd = action.payload.taskInd

            const userInd = getUserInd(state);
            state.userList[userInd].tasks[taskInd].assigned = names
            localStorage.setItem(lsKey, JSON.stringify(state))
        },
        editStatus: (state, action) => {

            const status = action.payload.status
            const taskInd = action.payload.taskInd

            const userInd = getUserInd(state);
            state.userList[userInd].tasks[taskInd].status = status
            localStorage.setItem(lsKey, JSON.stringify(state))
        }
    }
})

export const { addUser, addTask, deleteTask, editTask, assignTask, editStatus } = tasksSlice.actions

export default tasksSlice.reducer