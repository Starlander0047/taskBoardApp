import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editTask } from '../../redux/taskRelated/tasks';

function Edittask(props) {
    const {editModalCloseRef } = props
    const taskInd = useSelector(state => state.taskInd.value)

    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
    const task = user.tasks[taskInd]

    const dispatch = useDispatch();
    const [editForm, setEditForm] = useState({ title: task.title, value: task.value })
    const handleInputs = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value })
    useEffect(() => {
        setEditForm({ title: task.title, value: task.value });
    }, [taskInd])
    const handleEdit = () => {
        try {
            dispatch(editTask({ ...editForm, taskInd }))
        } catch (error) {
            console.log(error)
        } finally {
            setEditForm({ title: "", value: "" })
            editModalCloseRef.current.click()
        }
    }
    return (
        <div className="container">
            <div className="form-group my-2">
                <label htmlFor="editTaskTitle">Title:</label>
                <input name='title' onChange={handleInputs} value={editForm.title} type="text" className="form-control" id="editTaskTitle" aria-describedby="titleHelp" placeholder="Enter Title" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="editTaskValue">Task:</label>
                <input name='value' onChange={handleInputs} value={editForm.value} type="text" className="form-control" id="editTaskValue" aria-describedby="valueHelp" placeholder="Enter Task" />
            </div>
            <button onClick={handleEdit} type="submit" className="btn btn-primary my-2">Edit Task</button>
        </div>
    )
}

export default Edittask