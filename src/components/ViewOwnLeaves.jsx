// import axios from "axios";
// import { useState } from "react";

// export function ViewOwnLeaves(){
//     const [store,setStore]=useState([]);

//     const AllLeaves = ()=>{
//       const token = localStorage.getItem("token"); 
//       if (!token) {
//         alert("You must login first");
//         return;
//       }
//         axios.get('http://localhost:3000/user/employee',{
//             headers:{
//                 Authorization:`Bearer ${token}`,
//             }
//         })
//         .then((res)=>{
//             setStore(res.data.data)
//         })
//     }
//     return (
//         <>
//         <h1>All Leave Requests</h1>
//         <button onClick={AllLeaves}>All Leaves</button>
//         <ul>
//         {store.map((e)=>(
//             <li key={e.id}>
//                 {e.startDate}--{e.endDate}--{e.leaveType}--{e.status}
//             </li>
//         ))}
//         </ul>
        
//         </>
//     )
// }


import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function ViewOwnLeaves() {
  const [store, setStore] = useState([]);
  const navigate = useNavigate();

  const AllLeaves = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must login first");
      navigate("/login");
      return;
    }

    axios
      .get("http://localhost:3000/user/employee", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setStore(res.data.data || []);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to fetch leaves ❌");
      });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col "
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/office-interior-open-space-flat-design-vector-illustration-businessmen-talking-modern-meeting-room-conference-hall_126523-3102.jpg?semt=ais_hybrid&w=740&q=80')",
      }}
    >
      {/* 🌿 Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md fixed top-0 left-0 right-0 z-10">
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
          </div>
        </div>
      </nav>

      {/* 🌿 Main Content */}
      <div className="flex-grow flex flex-col items-center pt-24 px-6">
        <div className="bg-white/5 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-5xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold text-gray-800">
              My Leave Requests
            </h2>
            <button
              onClick={AllLeaves}
              className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg shadow-md transition duration-200"
            >
              Fetch All Leaves
            </button>
          </div>

          {store.length === 0 ? (
            <p className="text-center text-gray-600">
              No leave requests yet. Click “Fetch All Leaves” to load data.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
                <thead className="bg-teal-100 text-gray-700">
                  <tr>
                    <th className="py-2 px-4 border-b">Start Date</th>
                    <th className="py-2 px-4 border-b">End Date</th>
                    <th className="py-2 px-4 border-b">Type</th>
                    <th className="py-2 px-4 border-b">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {store.map((e) => (
                    <tr
                      key={e.id}
                      className="text-center hover:bg-teal-50 transition duration-150"
                    >
                      <td className="py-2 px-4 border-b">{e.startDate}</td>
                      <td className="py-2 px-4 border-b">{e.endDate}</td>
                      <td className="py-2 px-4 border-b capitalize">
                        {e.leaveType}
                      </td>
                      <td
                        className={`py-2 px-4 border-b font-medium ${
                          e.status === "approved"
                            ? "text-green-600"
                            : e.status === "rejected"
                            ? "text-red-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {e.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
