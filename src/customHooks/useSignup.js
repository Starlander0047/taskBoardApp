import { useRef, useState } from "react"
import { useDispatch } from "react-redux"
import { setUser } from "../redux/userRelated/user"
import { setAuth } from "../redux/authRelated/auth"

export default function useSignup() {

    const dispatch = useDispatch()
    const modalCloseRef = useRef(null)

    const [creds, setCreds] = useState({ userName: "", email: "", pass: "", confPass: "" })
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })

    const handleSignup = () => {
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
        }
    }

    return {
        modalCloseRef,
        creds,
        handleInputs,
        handleSignup,
    }
}