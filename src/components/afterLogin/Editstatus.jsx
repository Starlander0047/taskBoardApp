import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { editStatus } from "../../redux/taskRelated/tasks";


function Editstatus(props) {
  const { editModalCloseRef } = props
  const dispatch = useDispatch();
  const taskInd = useSelector(state => state.taskInd.value)
  const handleEdit = () => {

    const selected = document.querySelector('input[name="statusRadio"]:checked');
    try {
      if (!!selected) dispatch(editStatus({ status: selected.value, taskInd }))
      else alert("Please Select Status!");
    } catch (error) {
      console.log(error)
    } finally{
      editModalCloseRef.current.click()
    }
  }

  useEffect(() => {
    const selected = document.querySelector('input[name="statusRadio"]:checked');
    if (!!selected) selected.checked = false

  }, [taskInd])

  return (
    <div className="container row">
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="Todo" id="Todo" />
        <label className="form-check-label" htmlFor="Todo">
          To-Do
        </label>
      </div>
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="InProgress" id="InProgress" />
        <label className="form-check-label" htmlFor="InProgress">
          In-Progress
        </label>
      </div>
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="Done" id="Done" />
        <label className="form-check-label" htmlFor="Done">
          Done
        </label>
      </div>
      <button onClick={handleEdit} type="submit" className="btn btn-primary my-2">Update Status</button>
    </div>
  )
}

export default Editstatus