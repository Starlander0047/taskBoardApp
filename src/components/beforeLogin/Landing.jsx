import Login from "./Login"
import Signup from "./Signup"
import '../../CSS/landing.css'


function Landing() {

  if (!localStorage.getItem("users")) localStorage.setItem("users", JSON.stringify([]))

  return (
    <div>

      <div className="header" >
        <h1>Welcome to Task Board App</h1>
      </div>
      <div className="form container">
        <Login />
        <Signup />
      </div>

      <div className="footer">
        <p>Mail Issues At: asad.alei0047@gmail.com</p>
        <p id="version">version: 1.0.0 </p>
      </div>

    </div>
  )
}

export default Landing