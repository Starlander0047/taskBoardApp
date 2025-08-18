import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../redux/userRelated/user";

export default function useAddtask() {

    const dispatch = useDispatch();

    const [form, setForm] = useState({ title: "", value: "", status: "*New", assigned: [] })
    const handleInputs = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = () => {
        try {
            dispatch(addTask(form))
        } catch (error) {
            console.log(error)
        } finally {
            setForm({ title: "", value: "", status: "*New", assigned: [] })
        }
    }

    return {
        form, handleInputs, handleSubmit
    }
}