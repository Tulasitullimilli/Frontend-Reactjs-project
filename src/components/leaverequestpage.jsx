import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

export function LeaveRequestPage() {
  const [store, setStore] = useState([]);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const token = localStorage.getItem("token");
    axios
      .post("http://localhost:3000/user/leave", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setStore([...store, res.data]);
        alert("Request submitted successfully ");
        reset();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit request ");
      });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{
        backgroundImage:
          "url('https://associatedtimeondemand.com/wp-content/uploads/2021/05/Leave.jpg')",
      }}
    >
      <nav className="bg-white/80 backdrop-blur-3xl shadow-md fixed top-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-teal-700">
            🌿 Employee Portal
          </h1>
          <div className="space-x-6 text-gray-700 font-medium">
            <Link
              to="/leaveRequest"
              className="hover:text-teal-600 transition duration-200"
            >
              Apply Leave
            </Link>
            <Link
              to="/allLeaves"
              className="hover:text-teal-600 transition duration-200"
            >
              My Leaves
            </Link>
            <button
              onClick={handleLogout}
              className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-1 rounded-lg shadow-md transition duration-200"
            >
              Logout
            </button>
            {/* <Link to="/" className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-1 rounded-lg shadow-md transition duration-200">LogOut</Link> */}
          </div>
        </div>
      </nav>
      <div className="flex-grow flex items-center justify-center pt-20 px-4">
        <div className="bg-white/50 backdrop-blur-4xl shadow-xl rounded-2xl p-10 w-full max-w-3xl">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Apply for Leave
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label className="block text-md font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                {...register("startDate", { required: "Enter start date" })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 hover:bg-white"
              />
            </div>

            <div>
              <label className="block text-md font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                {...register("endDate", { required: "Enter end date" })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 hover:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-md font-medium text-gray-700 mb-1">
                Leave Type
              </label>
              <select
                {...register("leaveType", { required: "Select leave type" })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 hover:bg-white"
              >
                <option value="">Select Type</option>
                <option value="casualLeave">Casual Leave</option>
                <option value="sickLeave">Sick Leave</option>
              </select>
            </div>

            <div className="sm:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-2 rounded-lg shadow-lg transition duration-200"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
