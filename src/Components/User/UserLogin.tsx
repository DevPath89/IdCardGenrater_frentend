import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"; // Keep axios, you'll need it
import { BASE_URL } from "../../utlis/contsact"; // Keep BASE_URL, you'll need it
import Swal from "sweetalert2";

const Schema = yup.object().shape({
  email: yup.string().required("Email is required").email("Invalid email format"),
  password: yup.string().required("Password is required").min(4, "Password must be at least 4 characters").max(8, "Password must be at most 8 characters"),
});

// Create an actual API service function for login
const userLoginService = async (data: any) => {
  // Use axios to send the login request to your backend
  return axios.post(`${BASE_URL}/login`, data);
};

// Remove the unused parameters `data` and `any`
const UserLogin = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(Schema),
  });

  const handleLogin = async (data: any) => {
    try {
      // 1. **Fix:** Call the dedicated service function, not the component itself.
      const response = await userLoginService(data);

      // 2. **Fix:** Use the correct response variable (`response`) and check its data.
      if (response?.data?.success === true) {
        // 3. **Fix:** Use the correct call signature for Swal.fire (title, text, icon) or the object overload (title, text, icon properties)
        Swal.fire("User Login", response.data.message, "success");
        navigate("/user-generate-card"); // Navigate on success
      } else {
        Swal.fire("User Login", response.data.message || "Login failed", "error");
      }
    } catch (err: any) {
      // 4. **Fix:** Handle network/server errors
      const errorMessage = err?.response?.data?.message || "Server Error. Please try again.";
      Swal.fire("User Login Failed", errorMessage, "error");
    }
  };
  
  // 5. **Fix:** Remove this line. Navigation should only happen *after* a successful login inside `handleLogin`.
  // navigate('/user-generate-card') 

  return (
    <>
      <div className="row in d-flex align-items-center ">
        <div className="col-sm-4 p-4 mx-auto border border-1 rounded-3">
          <h2 className="mb-2 text-center"><span className="text-warning">User</span>login</h2>
          <form onSubmit={handleSubmit((d) => handleLogin(d))}>
            <span>Email</span>
            <input type="text" {...register("email")} className="form-control mb-2" placeholder="Enter Your Email" />
            {errors.email && <p className="text-danger mb-2">{errors.email.message}</p>}
            <span>Password</span>
            <input type="password" {...register("password")} className="form-control mb-2" placeholder="Enter Your Password" /> {/* Changed type to password */}
            {errors.password && <p className="text-danger mb-2">{errors.password.message}</p>}

            <input type="submit" value="User Login" className="w-100 my-2 form-control border-0 mybtncolor" />
            <Link className="nav-link text-light text-end mt-2" to="/user-register">Don't have any Account Register Here </Link>
          </form>
        </div>
      </div>
    </>
  );
};
export default UserLogin;