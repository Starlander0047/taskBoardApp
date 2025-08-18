import { useState } from "react";
import { useDispatch } from "react-redux";
import { setAuth } from "../redux/authRelated/auth";
import { setUser } from "../redux/userRelated/user";


export default function useLogin() {

    const dispatch = useDispatch()

    const [creds, setCreds] = useState({ email: "", pass: "" })
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })

    const handleLogin = () => {
        try {
            const users = JSON.parse(localStorage.getItem("users"))
            const userInd = users.findIndex(user => user.email === creds.email)
            if (userInd > -1 && users[userInd].password === creds.pass) {
                const user = users[userInd]
                dispatch(setUser({ userInd, user }))
                dispatch(setAuth())
            }
            else {
                alert("Wrong Password or Email or Non Existing User !")
            }

        } catch (error) {
            alert(error)

        } finally {
            setCreds({ email: "", pass: "" })
        }
    }

    return {
        creds, handleInputs, handleLogin
    }

}