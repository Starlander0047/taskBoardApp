import Task from "./Task"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { deleteTask } from "../../redux/taskRelated/tasks"

function tasks() {
    const dispatch = useDispatch()
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]

    const handleDelete = (taskInd) => {
        try {
            dispatch(deleteTask(taskInd))
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <>
            {/* For Search */}
            <div className="search">

            </div>
            {/* For Tasks */}
            <div className="container row">
                <h3>Tasks:</h3>
                {user.tasks.length===0 && <p style={{color: "red", textAlign: "center"}}>*No Tasks To Display</p> }

                { user.tasks.map((task, ind, arr) => <Task task={task} taskInd={ind} handleDelete={handleDelete} key={ind} />) }
            </div>
        </>
    )
}

export default tasks