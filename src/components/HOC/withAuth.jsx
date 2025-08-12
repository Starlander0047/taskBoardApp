import Landing from "../beforeLogin/Landing"


function withAuth(Component)
{
  return(
    function(props)
    {
        const token = sessionStorage.getItem("authToken")
        if(!!token)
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