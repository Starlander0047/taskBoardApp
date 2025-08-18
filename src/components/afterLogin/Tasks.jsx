import Task from "./Task"
import withAction from "../HOC/withAction"
import useTasks from "../../customHooks/useTasks"

function tasks() {
    
    const { editModalOpenRef, editModalCloseRef, taskAction, hideOperations, filteredTasks, filterForm, handleFilter, handleDelete, handleEdit, handleAssign, handleStatus } = useTasks()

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
                {filteredTasks.length === 0 && <p style={{ color: "red", textAlign: "center" }}>*No Tasks To Display</p>}

                {filteredTasks.map((task, ind, arr) => <Task task={task} taskInd={ind} handleDelete={handleDelete} handleEdit={handleEdit} handleAssign={handleAssign} handleStatus={handleStatus} hideOperations={hideOperations} key={ind} />)}
            </div>
        </>
    )
}

export default tasks