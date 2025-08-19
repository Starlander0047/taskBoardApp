import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { editStatus } from "../redux/userRelated/user";
import { selectTaskInd } from '../redux/selectors/userSelectors';

export default function (props) {

    const { editModalCloseRef } = props
    const dispatch = useDispatch();
    
    const taskInd = useSelector(selectTaskInd)

    const handleEdit = () => {
        const selected = document.querySelector('input[name="statusRadio"]:checked');
        try {
            if (!!selected) dispatch(editStatus({ status: selected.value, taskInd }))
            else alert("Please Select Status!");
        } catch (error) {
            console.log(error)
        } finally {
            editModalCloseRef.current.click()
        }
    }

    useEffect(() => {
        const selected = document.querySelector('input[name="statusRadio"]:checked');
        if (!!selected) selected.checked = false

    }, [taskInd])

    return {
        handleEdit
    }
}