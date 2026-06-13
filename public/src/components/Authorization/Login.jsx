import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

import { RxPerson, RxEyeOpen, RxEyeClosed } from "react-icons/rx";
import { FiLock, FiLogIn } from "react-icons/fi";
import axios from "axios";
import { loginRoute } from "../../utils/APIRoutes";
import { toastOptions } from "../../utils/constants";

function Login({ isActive }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const validateForm = () => {
    const { username, password } = values;
    if (username === "") {
      toast.error("Username or Password is incorrect", toastOptions);
      return false;
    } else if (password === "") {
      toast.error("Username or Password is incorrect", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (validateForm()) {
      try {
        setLoading(true);
        const config = {
          headers: {
            "Content-type": "application/json",
          },
        };
        const { username, password } = values;
        const { data } = await axios.post(loginRoute, {
          username,
          password,
        }, config);
        
        if (data.status === false) {
          toast.error(data.msg, toastOptions);
        }
        if (data.status === true) {
          localStorage.setItem(
            process.env.REACT_APP_LOCALHOST_KEY,
            JSON.stringify(data)
          );
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response?.data?.msg || "Login failed", toastOptions);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <div className="login-wrapper form-container">
        <form className="form login" onSubmit={(event) => handleSubmit(event)}>
          <div className="form-header">
            <span className="title">Welcome Back</span>
            <p className="subtitle">Sign in to continue to ChatApp</p>
          </div>

          <div className="inputs">
            <div className="input-field">
              <RxPerson />
              <input
                type="text"
                placeholder="Username"
                name="username"
                value={values.username}
                onChange={(e) => handleChange(e)}
                disabled={loading}
              />
            </div>

            <div className="input-field">
              <FiLock />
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
          </div>

          <div>
            <button 
              type="submit" 
              className="input-field button"
              disabled={loading}
            >
              <FiLogIn style={{ marginRight: "8px" }} />
              {loading ? "Logging In..." : "Sign In"}
            </button>
          </div>

          <div className="login-signup">
            <span className="text">
              Don't have an account?{" "}
              <button 
                onClick={() => isActive("no")} 
                className="login-link"
                type="button"
              >
                Create One
              </button>
            </span>
          </div>
        </form>
      </div>
      <ToastContainer />
    </>
  );
}

export default Login;
