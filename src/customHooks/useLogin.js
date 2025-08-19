import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../redux/authRelated/auth";
import { setUser } from "../redux/userRelated/user";
import { removeLoading, setLoading } from "../redux/loadingRelated/spinner";


export default function useLogin() {

    const dispatch = useDispatch()
    const loading = useSelector(state => state.loading.loading)

    const [creds, setCreds] = useState({ email: "", pass: "" })
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })

    const handleLogin = (e) => {

        e.preventDefault()
        dispatch(setLoading())
        setTimeout(() => {      // *******ZABARDASTI KA LOADING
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
                dispatch(removeLoading())
            }
        }, 2000);

    }

    return {
        creds, handleInputs, handleLogin, loading
    }

}