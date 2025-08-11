import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Dashboard from './Dashboard'
import Metric from './Metric'

function Account() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path='/dashboard' element={<Dashboard/>} />
                <Route path='/metric' element={<Metric/>} />
            </Routes>
        </Router>
    )
}

export default Account