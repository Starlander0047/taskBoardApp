import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask } from "../redux/userRelated/user";
import { defaultTaskInd, setTaskInd } from "../redux/taskRelated/taskInd"
import { selectUser } from '../redux/selectors/userSelectors';

export default function () {
    const dispatch = useDispatch()
    const [taskAction, setTaskAction] = useState("none")

    const editModalOpenRef = useRef(null)
    const editModalCloseRef = useRef(null)


    const user = useSelector(selectUser)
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
            dispatch(defaultTaskInd())
        }
    }

    // Edit
    const handleEdit = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("edittask")
        editModalOpenRef.current.click()
    }

    // Assign
    const handleAssign = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("editassign")
        editModalOpenRef.current.click()
    }

    // Status
    const handleStatus = (taskInd) => {
        dispatch(setTaskInd(taskInd))
        setTaskAction("editstatus")
        editModalOpenRef.current.click()
    }

    // Task Filter Code Starts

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

    // Task Filter Code Ends

    return {
        editModalOpenRef,
        editModalCloseRef,
        taskAction,
        hideOperations,
        filteredTasks,
        filterForm,
        handleFilter,
        handleDelete,
        handleEdit,
        handleAssign,
        handleStatus,
    }
}