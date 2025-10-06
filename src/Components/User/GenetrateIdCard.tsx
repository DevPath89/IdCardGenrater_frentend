// src/Components/GenerateIdCard.tsx (Corrected)
import * as yup from "yup";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Swal from "sweetalert2";
import { CardGernator } from "../../Services/Services"; // your axios service
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface IFormInputs {
  name: string;
  email: string;
  contact: string;
  fname: string;
  mname: string;
  college: string;
  enrollment: string;
  branch: string;
  dob: string;
  img: FileList; // File input
}

const Schema = yup.object().shape({
  name: yup.string().required("Name is required").min(3).max(50),
  email: yup.string().required("Email is required").email("Invalid email format"),
  contact: yup.string().required("Contact is required").min(10).max(11),
  fname: yup.string().required("Father's name is required").min(3).max(50),
  mname: yup.string().required("Mother's name is required").min(3).max(50),
  college: yup.string().required("College name is required").min(3).max(100),
  enrollment: yup.string().required("Enrollment number is required").min(3).max(20),
  branch: yup.string().required("Branch is required").min(2).max(10),
  dob: yup.string().required("Date of Birth is required"),
  // 1. **Fix:** Use yup.mixed<FileList>() to specify the type.
  img: yup
    .mixed<FileList>()
    .required("Please upload a profile picture")
    .test(
      "fileType",
      "Only JPEG, PNG, or JPG image files are allowed",
      // 2. **Fix:** The value here will be of type FileList or null/undefined based on Yup's context.
      (value) => {
        if (!value || value.length === 0) return false;
        // The value is already correctly typed as FileList due to yup.mixed<FileList>()
        return ["image/jpeg", "image/png", "image/jpg"].includes(value[0].type);
      }
    ),
});

const GenerateIdCard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IFormInputs>({
    // This resolver now matches the IFormInputs structure.
    resolver: yupResolver(Schema),
  });

  const handleClick: SubmitHandler<IFormInputs> = async (data) => {
    setLoading(true);
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const k = key as keyof IFormInputs;
      if (k === "img") formData.append("img", data.img[0]);
      // 3. **Fix:** Cast the value to string or Blob/File before appending to FormData.
      // Assuming all other fields are strings based on your inputs/schema.
      else formData.append(k, data[k] as string); 
    });

    try {
      const response = await CardGernator(formData);
      // 4. **Fix:** Use the correct Swal.fire signature (title, text, icon).
      Swal.fire("Success", response.data.message, "success");
      reset();
      navigate("/user-view");
    } catch (err: any) {
      // 5. **Fix:** Use the correct Swal.fire signature (title, text, icon).
      Swal.fire("Error", err?.response?.data?.message || "Server Error", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col-sm-8 border border-1 rounded-2 p-3 mx-auto mt-5 shadow-sm">
        <h1 className="text-center my-3">
          <span className="text-warning">Generate</span> IdCard
        </h1>
        <form onSubmit={handleSubmit(handleClick)}>
          {/* ... (rest of the form fields remain the same) ... */}
          {/* Row 1 */}
          <div className="row px-3">
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Name" className="form-control" {...register("name")} />
              {errors.name && <p className="text-danger">{errors.name.message}</p>}
            </div>
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Email" className="form-control" {...register("email")} />
              {errors.email && <p className="text-danger">{errors.email.message}</p>}
            </div>
          </div>

          {/* Row 2 */}
          <div className="row px-3">
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Father Name" className="form-control" {...register("fname")} />
              {errors.fname && <p className="text-danger">{errors.fname.message}</p>}
            </div>
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Mother Name" className="form-control" {...register("mname")} />
              {errors.mname && <p className="text-danger">{errors.mname.message}</p>}
            </div>
          </div>

          {/* Row 3 */}
          <div className="row px-3">
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your College Name" className="form-control" {...register("college")} />
              {errors.college && <p className="text-danger">{errors.college.message}</p>}
            </div>
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Enrollment No" className="form-control" {...register("enrollment")} />
              {errors.enrollment && <p className="text-danger">{errors.enrollment.message}</p>}
            </div>
          </div>

          {/* Row 4 */}
          <div className="row px-3">
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Branch" className="form-control" {...register("branch")} />
              {errors.branch && <p className="text-danger">{errors.branch.message}</p>}
            </div>
            <div className="col-sm-6 p-2">
              <input type="date" className="form-control" {...register("dob")} />
              {errors.dob && <p className="text-danger">{errors.dob.message}</p>}
            </div>
          </div>

          {/* Row 5 */}
          <div className="row px-3">
            <div className="col-sm-6 p-2">
              <input type="text" placeholder="Enter Your Contact No" className="form-control" {...register("contact")} />
              {errors.contact && <p className="text-danger">{errors.contact.message}</p>}
            </div>
            <div className="col-sm-6 p-2">
              <input type="file" className="form-control" {...register("img")} />
              {errors.img && <p className="text-danger">{errors.img.message}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <div className="row px-2 mt-3 mb-3">
            <div className="col-sm-12 mx-auto">
              <button className="btn form-control mybtncolor" disabled={loading}>
                {loading ? "Generating..." : "Generate Id Card"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GenerateIdCard;