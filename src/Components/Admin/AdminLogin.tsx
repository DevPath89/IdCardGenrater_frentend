import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { adminLogin } from "../../Services/Services";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Schema = yup.object().shape({
  email: yup.string().required().email(),
  password: yup.string().required().min(4).max(8),
});

const AdminLogin = () => {
  const navigate=useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(Schema),
  });

  const handleLogin = async (data: any) => {
    try {
      const res = await adminLogin(data);
      console.log(res);
      if (res.data.success == true) {
        Swal.fire({
          title: res.data.message,
          text: "Admin Login Successfully..",
          icon: "success",
        });
        delete res.data.result.password;
        const adminInfo = {
          result: res.data.result,
          token: res.data.token,
          userType: "admin",
        };
        localStorage.setItem('userInfo',JSON.stringify(adminInfo))
        navigate('/admin-view')
      } else {
        Swal.fire({
          title: res.data.message,
          text: "Admin Login Failed",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Something went wrong, please try again later.",
        icon: "error",
      });
    }
  };

  return (
    <>
      <div className="row in d-flex align-items-center">
        <div className="col-sm-4 p-4 mx-auto border border-1 rounded-3">
          <h2 className="mb-2 text-center"><span className="text-warning">Admin</span> login</h2>
          <form onSubmit={handleSubmit((d) => handleLogin(d))}>
            <span>Email</span>
            <input
              type="text"
              {...register("email")}
              className="form-control mb-2"
              placeholder="Enter Your Email"
            />
            {errors.email && <p className="text-danger mb-2">{errors.email.message}</p>}

            <span>Password</span>
            <input
              type="password"
              {...register("password")}
              className="form-control mb-2"
              placeholder="Enter Your Password"
            />
            {errors.password && <p className="text-danger mb-2">{errors.password.message}</p>}

            <input
              type="submit"
              value="Admin Login"
              className="w-100 mt-1 form-control border-0 mybtncolor"
            />
          </form>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
