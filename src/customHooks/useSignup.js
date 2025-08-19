import { useRef, useState } from "react"
import { useDispatch } from "react-redux"
import { setUser } from "../redux/userRelated/user"
import { setAuth } from "../redux/authRelated/auth"
import { useSelector } from "react-redux"
import { removeLoading, setLoading } from "../redux/loadingRelated/spinner";

export default function useSignup() {

    const dispatch = useDispatch()
    const loading = useSelector(state => state.loading.loading)
    const modalCloseRef = useRef(null)

    const [creds, setCreds] = useState({ userName: "", email: "", pass: "", confPass: "" })
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })

    const handleSignup = (e) => {
        e.preventDefault()
        dispatch(setLoading())
        setTimeout(() => {
            try {
                const newUser =
                {
                    name: creds.userName,
                    email: creds.email,
                    password: creds.pass,
                    tasks: []
                }
                const users = JSON.parse(localStorage.getItem("users"))
                if (!!users) {
                    const ID = users.findIndex(user => user.email === newUser.email)
                    if (ID > -1) {
                        alert("This email is already used!")
                    }
                    else {
                        const userInd = users.length
                        users.push(newUser)
                        dispatch(setUser({ userInd, user: newUser }))
                        dispatch(setAuth())
                        localStorage.setItem("users", JSON.stringify(users))
                    }
                }
            } catch (error) {
                alert(error)
            } finally {
                setCreds({ userName: "", email: "", pass: "", confPass: "" })
                modalCloseRef.current.click()
                dispatch(removeLoading())
            }
        }, 2000);
    }

    return {
        modalCloseRef,
        creds,
        handleInputs,
        handleSignup,
        loading
    }
}