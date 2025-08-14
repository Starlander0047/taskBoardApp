import './App.css'
import Account from './components/afterLogin/Account'
// import Landing from './components/beforeLogin/Landing'
import withAuth from './components/HOC/withAuth'

function App() {
  const AccountAuth = withAuth(Account)
  return (
    // Render with help of with auth
    <AccountAuth/>
    )
}

export default App
