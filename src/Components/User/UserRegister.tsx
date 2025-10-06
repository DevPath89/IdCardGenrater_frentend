import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios"; // Keep
import { BASE_URL } from "../../utlis/contsact"; // Keep
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom"; // Add Link if needed

const Schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().required("Email is required").email("Invalid email format"),
  password: yup.string().required("Password is required").min(4, "Password must be at least 4 characters").max(8, "Password must be at most 8 characters"),
});

// Create an actual API service function for register
const userRegisterService = async (data: any) => {
  // Use axios to send the registration request to your backend
  return axios.post(`${BASE_URL}/register`, data);
};

// Remove the unused parameter `data`
const UserRegister = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(Schema),
  });

  const handleRegister = async (data: any) => {
    try {
      // 1. **Fix:** Call the dedicated service function, not the component itself.
      const response = await userRegisterService(data);

      // 2. **Fix:** Check the correct response variable (`response`) and use correct Swal signature.
      if (response.data.success === true && response.data.code === 201) {
        Swal.fire("User Register Success", response.data.message, "success");
        navigate("/user-login"); // Navigate on success
      } else {
        Swal.fire("User Register Failed", response.data.message || "Registration failed", "error");
      }
    } catch (err: any) {
      // 3. **Fix:** Handle network/server errors
      const errorMessage = err?.response?.data?.message || "Server Error. Please try again.";
      Swal.fire("User Register Failed", errorMessage, "error");
    }
  };

  // 4. **Fix:** Remove this line. Navigation should only happen *after* a successful registration inside `handleRegister`.
  // navigate('/user-login') 

  return (
    <>
      <div className="row in d-flex align-items-center ">
        <div className="col-sm-4 p-4 mx-auto border border-1 rounded-3">
          <h2 className="mb-2 text-center"><span className="text-warning">User</span>Register</h2>
          <form onSubmit={handleSubmit((d) => handleRegister(d))}>
            <span>Name</span>
            <input type="text" {...register("name")} className="form-control mb-2" placeholder="Enter Your name" />
            {errors.name && <p className="text-danger mb-2">{errors.name.message}</p>}
            <span>Email</span>
            <input type="text" {...register("email")} className="form-control mb-2" placeholder="Enter Your Email" />
            {errors.email && <p className="text-danger mb-2">{errors.email.message}</p>}
            <span>Password</span>
            <input type="password" {...register("password")} className="form-control mb-2" placeholder="Enter Your Password" /> {/* Changed type to password */}
            {errors.password && <p className="text-danger mb-2">{errors.password.message}</p>}

            <input type="submit" value="User Register" className="w-100 my-2 form-control border-0 mybtncolor" />
            <Link className="nav-link text-light text-end mt-2" to="/user-login">Already have an Account? Login Here </Link>
          </form>
        </div>
      </div>
    </>
  );
};
export default UserRegister;