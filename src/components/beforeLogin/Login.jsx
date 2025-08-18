import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { setAuth } from "../../redux/auth/auth"

function Login() {
    const dispatch = useDispatch()
    const [creds, setCreds] = useState({ email: "", pass: "" })
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })
    const users = useSelector((state) => state.tasks.userList)
    const handleLogin = () => {
        try {
            const userInd = users.findIndex((user) => user.email === creds.email)
            if(userInd > -1 && users[userInd].password === creds.pass)
            {
                const user = users[userInd]
                sessionStorage.setItem("authToken", user.id) /////////////////// Need to do this with JWT
                dispatch(setAuth())
            }
            else
            {
                alert("Wrong Password or Email or Both !")
            }

        } catch (error) {
            alert(error)

        } finally {
            setCreds({ email: "", pass: "" })
        }
    }

    return (
        <>
            <div className="form-group my-2">
                <label htmlFor="loginInputEmail">Email address</label>
                <input name="email" onChange={handleInputs} value={creds.email} type="email" className="form-control" id="loginInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="loginInputPassword">Password</label>
                <input name="pass" onChange={handleInputs} value={creds.pass} type="password" className="form-control" id="loginInputPassword" placeholder="Password" />
            </div>
            <button onClick={handleLogin} type="submit" className="btn btn-primary my-2">Submit</button>
        </>
    )
}

export default Login