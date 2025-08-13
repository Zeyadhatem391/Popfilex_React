import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/Auth.css";
import { UserContext } from "../UserContext"; 

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    password_confirmation: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext); 

  const resetForm = () => {
    setForm({
      email: "",
      password: "",
      name: "",
      password_confirmation: "",
    });
    setErrors({});
  };

  const toggleForm = () => {
    resetForm();
    setIsLogin(!isLogin);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin
      ? "http://127.0.0.1:8000/api/login"
      : "http://127.0.0.1:8000/api/register";

    try {
      const response = await axios.post(url, form, {
        withCredentials: true,
      });

      if (isLogin) {
        localStorage.setItem("token", response.data.Token);
        localStorage.setItem("user", JSON.stringify(response.data.User));
        setUser(response.data.User); 
        resetForm();
        navigate("/");
      } else {
        resetForm();
        setIsLogin(true);
        navigate("/login");
      }
    } catch (err) {
      const apiErrors = err.response?.data?.errors || {};
      const message = err.response?.data?.message || "error.";
      setErrors(apiErrors);
      if (!Object.keys(apiErrors).length) alert(message);
    }
  };

  const renderError = (field) =>
    errors[field] && (
      <div className="text-danger small mt-1">{errors[field][0]}</div>
    );

  return (
    <div className="auth-container d-flex align-items-center justify-content-center">
      <div className="auth-box p-4 shadow">
        <h2 className="text-center mb-4">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit} autoComplete="off">
          {!isLogin && (
            <div className="form-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                name="name"
                value={form.name}
                onChange={handleChange}
                autoComplete="off"
                required
              />
              {renderError("name")}
            </div>
          )}

          <div className="form-group mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="new-email"
              required
            />
            {renderError("email")}
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
            {renderError("password")}
          </div>

          {!isLogin && (
            <div className="form-group mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                name="password_confirmation"
                value={form.password_confirmation}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              {renderError("password_confirmation")}
            </div>
          )}

          <button type="submit" className="btn btn-danger w-100 mb-3">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center toggle-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button className="btn btn-link text-danger" onClick={toggleForm}>
            {isLogin ? "Create Account" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
