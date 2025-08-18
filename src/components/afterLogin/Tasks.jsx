import Task from "./Task"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { deleteTask } from "../../redux/taskRelated/tasks"
import { useRef, useState } from "react"
import withAction from "../HOC/withAction"
import { setTaskInd } from "../../redux/taskRelated/taskInd"

function tasks() {
    const [taskAction, setTaskAction] = useState("none")
    const editModalOpenRef = useRef(null)
    const editModalCloseRef = useRef(null)
    const dispatch = useDispatch()
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
    const tasks = user.tasks

    // Delete
    const handleDelete = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("Delete")
        try {
            dispatch(deleteTask(taskInd))
        } catch (error) {
            console.log(error)
        }
        finally {
            setTaskAction("none")
            dispatch(setTaskInd(-1))
        }
    }
    // Edit
    const handleEdit = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("edittask")
        editModalOpenRef.current.click()
    }
    const handleAssign = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("editassign")
        editModalOpenRef.current.click()
    }
    const handleStatus = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("editstatus")
        editModalOpenRef.current.click()
    }
    // Filter starts
    const [filterForm, setFilterForm] = useState({ statusFilter: "", assignToFilter: "" })
    const handleFilter = (e) => setFilterForm({ ...filterForm, [e.target.name]: e.target.value })
    let filteredTasks = []
    try {
        const statusRegex = new RegExp(filterForm.statusFilter, "i")
        const assignToRegex = new RegExp(filterForm.assignToFilter, "i")
        filteredTasks = tasks.filter(task => {
            const t = task.assigned.join("  ")
            return !!t.match(assignToRegex) && !!task.status.match(statusRegex)
        })
    } catch (error) {
        alert("Invalid Filter or Other Issue")
        setFilterForm({ statusFilter: "", assignToFilter: "" })
    }

    let hideOperations = false // So that no can perform any operations as it will lead wrong updation of tasks because instead of taskID we are using TaskInd for any operations
    if (filteredTasks.length !== tasks.length) hideOperations = true
    // Filter Ends

    return (
        <>
            {/* For Search */}
            <div className="container row my-4">
                <h3>Apply Task Filters:</h3>
                <div className="container d-flex">
                    <div className="container">
                        <div className="form-group">
                            <input type="text" className="form-control" id="searchByStatus" aria-describedby="searchByStatusHelp" placeholder="Enter Status Filter" name="statusFilter" value={filterForm.statusFilter} onChange={handleFilter} />
                        </div>
                    </div>
                    <div className="container">
                        <div className="form-group">
                            <input type="text" className="form-control" id="searchByAssigned" aria-describedby="searchByAssignedHelp" placeholder="Enter Assigned-To Filter" name="assignToFilter" value={filterForm.assignToFilter} onChange={handleFilter} />
                        </div>
                    </div>
                </div>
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
                                    {withAction(taskAction, editModalCloseRef)}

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
                <h3>Your Tasks:</h3>
                {tasks.length === 0 && <p style={{ color: "red", textAlign: "center" }}>*No Tasks To Display</p>}

                {filteredTasks.map((task, ind, arr) => <Task task={task} taskInd={ind} handleDelete={handleDelete} handleEdit={handleEdit} handleAssign={handleAssign} handleStatus={handleStatus} hideOperations={hideOperations} key={ind} />)}
            </div>
        </>
    )
}

export default tasks