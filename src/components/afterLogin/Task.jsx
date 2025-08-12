
function Task(props) {
    return (
        <div className="card mx-3" style={{width: "18rem"}}>
            <div className="card-body">
                <h5 className="card-title">{props.task.title}</h5>
                <h6 className="card-subtitle mb-2 text-body-secondary">{props.task.status}</h6>
                <p className="card-text">{props.task.value}</p>
                <a href="#" className="card-link">Card link</a>
                <a href="#" className="card-link">Another link</a>
            </div>
        </div>
    )
}

export default Task