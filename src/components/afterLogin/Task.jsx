

function Task(props) {

    return (
        <div className="col-md-3 my-3" >
            <div className="card mx-3" style={{ width: "17rem" }}>
                <div className="card-body">
                    <h5 className="card-title">{props.task.title}</h5>
                    <h6 className="card-subtitle mb-2 text-body-secondary">{props.task.status}</h6>
                    <p className="card-text">{props.task.value}</p>
                    <small className="form-text text-muted" >Assigned: { props.task.assigned.join(", ")} </small>
                    <div className= {`container ${props.hideOperations ? 'd-none' : ""}`}>
                        <i className="fa-solid fa-trash mx-2" style={{ color: "#e70404", cursor: "pointer" }} onClick={() => props.handleDelete(props.taskInd)} title="Delete Task"></i>
                        <i className="fa-solid fa-pen-to-square mx-2" style={{ color: "#FFD43B", cursor: "pointer" }} onClick={() => props.handleEdit(props.taskInd)} title="Edit Task" ></i>
                        <i className="fa-solid fa-user-plus mx-2" style={{ color: "#63E6BE", cursor: "pointer" }} onClick={() => props.handleAssign(props.taskInd)} title="Assign Task"></i>
                        <i className="fa-solid fa-bars-progress mx-2" style={{ color: "#74C0FC", cursor: "pointer" }} onClick={() => props.handleStatus(props.taskInd)} title="Status Update" ></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Task