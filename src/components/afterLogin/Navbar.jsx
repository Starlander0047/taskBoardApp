import {Link} from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { removeAuth} from '../../redux/auth/auth'

function Navbar() {
    const dispatch = useDispatch()
    const handleLogout = () => {
        sessionStorage.clear('authToken')
        dispatch(removeAuth())
    }
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Link to='/' className="navbar-brand">TaskBoard</Link>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to="/dashboard" className="nav-link" aria-current="page">Dashboard</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/metric" className="nav-link" aria-current="page">Metrics</Link>
                        </li>   
                    </ul>
                    <button onClick={handleLogout} className="btn btn-info">Logout</button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar