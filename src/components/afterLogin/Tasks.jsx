import Task from "./Task"
import { useSelector } from "react-redux"

function tasks() {
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
    return (
        <>
            <div className="search">

            </div>
            <div className="tasks d-flex">
                { user.tasks.map(task => <Task task={task} key={task.taskID} />) }
            </div>
        </>
    )
}

export default tasks