import Edittask from "./Edittask"

function Task(props) {
    return (
        <div className="card mx-2" style={{ width: "20rem" }}>
            <div className="card-body">
                <h5 className="card-title">{props.task.title}</h5>
                <h6 className="card-subtitle mb-2 text-body-secondary">{props.task.status}</h6>
                <p className="card-text">{props.task.value}</p>
                <div className="container">
                    <button onClick={() => props.handleDelete(props.taskInd)} className="btn btn-danger">Delete Task</button>
                    <Edittask taskInd={props.taskInd} />
                </div>
            </div>
        </div>
    )
}

export default Task