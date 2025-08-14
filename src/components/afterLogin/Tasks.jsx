import Task from "./Task"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { deleteTask } from "../../redux/taskRelated/tasks"
import { useRef, useState } from "react"
import { editTask } from "../../redux/taskRelated/tasks"
import Edittask from "./Edittask"
import withAction from "../HOC/withAction"

function tasks() {
    const [taskInd, setTaskInd] = useState(null)
    const [taskAction, setTaskAction] = useState("none")
    const editModalOpenRef = useRef(null)
    const editModalCloseRef = useRef(null)
    const dispatch = useDispatch()
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
    // Delete
    const handleDelete = (taskInd) => {
        setTaskAction("Delete")
        setTaskInd(taskInd)
        try {
            dispatch(deleteTask(taskInd))
        } catch (error) {
            console.log(error)
        }
        finally {
            setTaskAction("none")
        }
    }
    // Edit
    const handleEdit = (taskInd) => {
        setTaskAction("edittask")
        setTaskInd(taskInd)
        editModalOpenRef.current.click()
        // setEditForm({ ...editForm, title: user.tasks[taskInd].title, value: user.tasks[taskInd].value, taskInd })
    }
    const handleAssign = (taskInd) => {
        setTaskAction("editassign")
        setTaskInd(taskInd)
        editModalOpenRef.current.click()
    }
    const handleStatus = (taskInd) => {
        setTaskAction("editstatus")
        setTaskInd(taskInd)
        editModalOpenRef.current.click()
    }
    return (
        <>
            {/* For Search */}
            <div className="search">

            </div>
            {/* Task Modal */}
            <div className="container">
                <div className="container">
                    {/* Button trigger modal */}
                    <button ref={editModalOpenRef} type="button" className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#editModal">
                        Edit
                    </button>

                    {/* Modal */}
                    <div className="modal fade" id="editModal" tabIndex="-1" role="dialog" aria-labelledby="editModalLabel" aria-hidden="true">
                        <div className="modal-dialog" role="document">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="editModalLabel">Edit  Form</h5>
                                </div>
                                <div className="modal-body">
                                    {/* Any type of form will render here */}
                                    {withAction(taskAction, taskInd, editModalCloseRef)}

                                </div>
                                <div className="modal-footer">
                                    <button ref={editModalCloseRef} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* For Tasks */}
            <div className="container row">
                <h3>Tasks:</h3>
                {user.tasks.length === 0 && <p style={{ color: "red", textAlign: "center" }}>*No Tasks To Display</p>}

                {user.tasks.map((task, ind, arr) => <Task task={task} taskInd={ind} handleDelete={handleDelete} handleEdit={handleEdit} handleAssign={handleAssign} handleStatus={handleStatus} key={ind} />)}
            </div>
        </>
    )
}

export default tasks