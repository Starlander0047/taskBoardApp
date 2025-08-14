

function Editassign() {
    return (
        <div className="container">
            {/* <div className="form-group my-2">
                <label htmlFor="editTaskTitle">Title:</label>
                <input name='title' onChange={handleInputs} value={editForm.title} type="text" className="form-control" id="editTaskTitle" aria-describedby="titleHelp" placeholder="Enter Title" />
            </div> */}
            <div className="form-group my-2">
                <label htmlFor="editTaskValue">Asad: </label>
                <input name='value' type="checkbox" className="form-control" id="editTaskValue" aria-describedby="valueHelp" />
            </div>
            <button type="submit" className="btn btn-primary my-2">Edit Task</button>
        </div>
    )
}

export default Editassign