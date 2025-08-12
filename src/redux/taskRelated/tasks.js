import { createSlice } from "@reduxjs/toolkit";
const lsKey = "userList"

// Setting initial value from local storage of browser
const initialState = {
    userList: [],
    id: 0
}
let ret = localStorage.getItem(lsKey)
if(!!ret)
{
    ret = JSON.parse(ret)
    initialState.userList = ret.userList
    initialState.id = ret.id
}


export const tasksSlice = createSlice({
    name: "tasks",
    initialState,
    reducers:{
        addUser: (state, action) =>{
            state.id+=1
            const userID = state.id

            const user = action.payload
            user.id = userID
            state.userList.push(user)
            localStorage.setItem(lsKey, JSON.stringify(state))
        }
    }
})

export const {addUser} = tasksSlice.actions

export default tasksSlice.reducer