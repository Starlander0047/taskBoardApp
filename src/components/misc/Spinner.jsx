import { useSelector } from "react-redux"


function Spinner() {
    const loading = useSelector(state => state.loading.loading)
    return (
        <div className={` container ${loading ? "" : "d-none"} `}>
            <i className="fa-solid fa-spinner fa-spin-pulse fa-xl" style={{color: "#74C0FC"}}></i>
        </div>
    )
}

export default Spinner