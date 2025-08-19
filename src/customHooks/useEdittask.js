import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editTask } from '../redux/userRelated/user'
import { selectTaskInd, selectUser } from '../redux/selectors/userSelectors';

export default function (props) {
    
    const dispatch = useDispatch();
    const { editModalCloseRef } = props

    const taskInd = useSelector(selectTaskInd)
    const user = useSelector(selectUser)
    const task = user.tasks[taskInd]

    const [editForm, setEditForm] = useState({ title: task.title, value: task.value })
    const handleInputs = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value })

    useEffect(() => {
        setEditForm({ title: task.title, value: task.value });
    }, [taskInd], [])

    const handleEdit = () => {
        try {
            dispatch(editTask({ ...editForm, taskInd }))
        } catch (error) {
            console.log(error)
        } finally {
            editModalCloseRef.current.click()
        }
    }

    return {
        editForm, handleInputs, handleEdit
    }

}