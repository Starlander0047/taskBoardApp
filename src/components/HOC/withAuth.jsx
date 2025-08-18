import Landing from "../beforeLogin/Landing"
import { useSelector } from "react-redux"


function withAuth(Component)
{
  const auth = useSelector(state => state.auth.value)
  return(
    function(props)
    {
        if(auth)
        {
            return <Component {...props}/>
        }
        else
        {
            return <Landing/>
        }
    }
  )
}

export default withAuth