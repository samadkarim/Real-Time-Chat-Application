import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { RxPerson, RxEyeOpen, RxEyeClosed } from "react-icons/rx";
import { MdOutlineAddAPhoto } from "react-icons/md";
import { FiMail, FiLock, FiUnlock } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { registerRoute } from "../../utils/APIRoutes";
import { toastOptions } from "../../utils/constants";

function Register({ isLoginActive }) {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isActive, setIsActive] = useState("not-active");
  const [loading, setLoading] = useState(false);
  const [profilePicName, setProfilePicName] = useState("");

  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    profilePic: "",
  });

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const imageUpload = (event) => {
    if (event.target.files[0]) {
      setValues({ ...values, profilePic: event.target.files[0] });
      setProfilePicName(event.target.files[0].name);
      setIsActive("active");
    }
  };

  const handleValidation = () => {
    const { password, confirmPassword, username, email } = values;
    if (password !== confirmPassword) {
      toast.error(
        "Password and confirm password should be same.",
        toastOptions
      );
      return false;
    } else if (username.length < 3) {
      toast.error(
        "Username should be greater than 3 characters.",
        toastOptions
      );
      return false;
    } else if (password.length < 6) {
      toast.error(
        "Password should be greater than 6 characters.",
        toastOptions
      );
      return false;
    } else if (email === "") {
      toast.error("Email is required.", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      try {
        setLoading(true);
        const { username, email, password, profilePic } = values;
        const formData = new FormData();
        formData.append("username", username);
        formData.append("email", email);
        formData.append("password", password);
        if (profilePic) {
          formData.append("profilePic", profilePic, profilePic.name);
        }
        const { data } = await axios.post(registerRoute, formData);
        if (data.status === false) {
          toast.error(data.msg, toastOptions);
        }
        if (data.status === true) {
          localStorage.setItem(
            process.env.REACT_APP_LOCALHOST_KEY,
            JSON.stringify(data.user)
          );
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response?.data?.msg || "Registration failed", toastOptions);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <div className="resiter-wrapper form-container">
        <form className="form signup" onSubmit={(event) => handleSubmit(event)}>
          <div className="form-header">
            <span className="title">Create Account</span>
            <p className="subtitle">Join ChatApp to start messaging</p>
          </div>

          <div className="input-field">
            <RxPerson />
            <input
              type="text"
              placeholder="Enter your name"
              name="username"
              value={values.username}
              onChange={(e) => handleChange(e)}
              disabled={loading}
            />
          </div>

          <div className="input-field">
            <FiMail />
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              value={values.email}
              onChange={(e) => handleChange(e)}
              disabled={loading}
            />
          </div>

          <div className="input-field">
            <FiUnlock />
            <input
              type={`${show ? "text" : "password"}`}
              placeholder="Password"
              name="password"
              value={values.password}
              onChange={(e) => handleChange(e)}
              disabled={loading}
            />
            {show ? (
              <RxEyeOpen
                className="password-icon"
                onClick={() => setShow(false)}
              />
            ) : (
              <RxEyeClosed
                className="password-icon"
                onClick={() => setShow(true)}
              />
            )}
          </div>

          <div className="input-field">
            <FiLock />
            <input
              type={`${showConfirm ? "text" : "password"}`}
              placeholder="Confirm Password"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={(e) => handleChange(e)}
              disabled={loading}
            />
            {showConfirm ? (
              <RxEyeOpen
                className="password-icon"
                onClick={() => setShowConfirm(false)}
              />
            ) : (
              <RxEyeClosed
                className="password-icon"
                onClick={() => setShowConfirm(true)}
              />
            )}
          </div>

          <div className="input-field">
            <MdOutlineAddAPhoto />
            <input
              type="file"
              name="profilePic"
              accept="image/*"
              className={`${isActive === "active" ? "active" : ""}`}
              onChange={(e) => imageUpload(e)}
              disabled={loading}
              placeholder={profilePicName || "Choose profile picture"}
            />
          </div>

          <button 
            type="submit" 
            className="button auth-button"
            disabled={loading}
            style={{ display: "block", width: "100%" }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="login-signup">
            <span className="text">
              Already have an account?{" "}
              <button 
                onClick={() => isLoginActive("yes")} 
                className="login-link"
                type="button"
              >
                Login Now
              </button>
            </span>
          </div>
        </form>
      </div>
      <ToastContainer />
    </>
  );
}

export default Register;
