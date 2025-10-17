import axios from "axios";
import jwt_decode from "jwt-decode";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

export function Login() {
  const [store, setStore] = useState([]);
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    axios
      .post("http://localhost:3000/user/login", data)
      .then((res) => {
        const token = res.data?.data?.access_token;
        console.log('token',token)
        if (!token) {
          alert("No token received from backend");
          return;
        }

        const decoded = jwt_decode(token);
        const role = decoded.role;
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        setStore(res.data);

        alert("Login successful ");

        if (role === "employee") navigate("/leaveRequest");
        else if (role === "manager") navigate("/manager");
        else if (role === "hr") navigate("/hrLeaves");
        else navigate("/");
      })
      .catch((err) => {
        console.error("Login error:", err);
        alert("Login failed ");
      });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-white/30 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-md mx-4">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Company Leave Portal
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: "Password is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg shadow-lg transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Are you a new user?{" "}
          <Link to="/register" className="text-teal-600 font-medium hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
