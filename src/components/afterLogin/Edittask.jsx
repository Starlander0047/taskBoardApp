import useEdittask from "../../customHooks/useEdittask"


function Edittask(props) {

    const { editForm, handleInputs, handleEdit } = useEdittask(props)

    return (
        <div className="container">
            <div className="form-group my-2">
                <label htmlFor="editTaskTitle">Title:</label>
                <input minLength={3} name='title' onChange={handleInputs} value={editForm.title} type="text" className="form-control" id="editTaskTitle" aria-describedby="titleHelp" placeholder="Enter Title" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="editTaskValue">Task:</label>
                <input minLength={3} name='value' onChange={handleInputs} value={editForm.value} type="text" className="form-control" id="editTaskValue" aria-describedby="valueHelp" placeholder="Enter Task" />
            </div>
            <button onClick={handleEdit} disabled={editForm.title.length<3 || editForm.value.length<3} type="submit" className="btn btn-primary my-2">Edit Task</button>
        </div> 
    )
}

export default Edittask