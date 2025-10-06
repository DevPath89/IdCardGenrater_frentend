import { Link } from "react-router-dom"
const Home = () => {
  return (
    <>
     <div className="row in d-flex align-items-center">
      <div className="col-sm-4 mx-auto mt-5 border border-1 p-4 rounded-3 outer">
        <Link className="nav-link py-2 form-control text-center mb-3 mybtncolor" to="/admin-login" > Admin Login</Link>
        <Link className="nav-link py-2 form-control text-center  mybtncolor" to="/user-login" > User Login</Link>
      </div>
      </div> 
    </>
  )
}

export default Home
