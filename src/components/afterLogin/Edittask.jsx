import { useState } from "react"
import { useDispatch } from "react-redux"
import { editTask } from "../../redux/taskRelated/tasks"

function Edittask(props) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ title: "", value: "" })
  const handleInputs = (e) => setForm({...form, [e.target.name]: e.target.value})
  const handleEdit = () => {
    setForm({ title: "", value: "" })
    try {
      const taskInd = props.taskInd
      console.log(taskInd)
      dispatch(editTask({...form, taskInd}))
    } catch (error) {
      console.log(error)
    } finally {
      setForm({ title: "", value: "" })
    }

  }
  return (
    <div className="container">
      {/* Button trigger modal */}
      <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#editModal">
        Edit
      </button>

      {/* Modal */}
      <div className="modal fade" id="editModal" tabIndex="-1" role="dialog" aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="editModalLabel">Edit  orm</h5>
            </div>
            <div className="modal-body">
              {/* Edit Form */}
              <div className="container">
                <div className="form-group my-2">
                  <label htmlFor="editTaskTitle">Title:</label>
                  <input name='title' onChange={handleInputs} value={form.title} type="text" className="form-control" id="editTaskTitle" aria-describedby="titleHelp" placeholder="Enter Title" />
                </div>
                <div className="form-group my-2">
                  <label htmlFor="editTaskValue">Task:</label>
                  <input name='value' onChange={handleInputs} value={form.value} type="text" className="form-control" id="editTaskValue" aria-describedby="valueHelp" placeholder="Enter Task" />
                </div>
                <button onClick={handleEdit} type="submit" className="btn btn-primary my-2">Edit Task</button>
              </div>

            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Edittask