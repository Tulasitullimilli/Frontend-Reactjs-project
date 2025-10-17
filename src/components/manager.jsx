import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Link } from "react-router-dom";

export function ManagerTable() {
  const [leaves, setLeaves] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const token = localStorage.getItem("token");

  if (!token) {
    alert("You must login first");
    return null;
  }


  const fetchLeaves = async () => {
    try {
      const res = await axios.get("http://localhost:3000/user/fetchmanager", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaves(res.data.data);
    } catch (err) {
      console.error("Error fetching leaves:", err);
      alert("Unauthorized or server error");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/user/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedLeave = res.data;

      alert(`Leave ${status}`);
      setLeaves((prev) =>
        prev.map((leave) =>
          leave.id === id ? { ...leave, status: updatedLeave.status } : leave
        )
      );
    } catch (err) {
      console.error("Error updating leave:", err);
      alert("Failed to update leave");
    }
  };

  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "ID" },
      {
        accessorKey: "user.name",
        header: "Employee Name",
        cell: ({ row }) => row.original.user?.name || "—",
      },
      {
        accessorKey: "user.email",
        header: "Email",
        cell: ({ row }) => row.original.user?.email || "—",
      },
      { accessorKey: "startDate", header: "Start Date" },
      { accessorKey: "endDate", header: "End Date" },
      { accessorKey: "leaveType", header: "Leave Type" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <span
              className={`font-semibold px-2 py-1 rounded-md ${
                status === "approved"
                  ? "text-green-600"
                  : status === "rejected"
                  ? "text-red-600"
                  : "text-yellow-600"
              }`}
            >
              {status}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const leave = row.original;
          return leave.status === "pending" ? (
            <div className="flex space-x-2">
              <button
                onClick={() => updateStatus(leave.id, "approved")}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition"
              >
                Approve
              </button>
              <button
                onClick={() => updateStatus(leave.id, "rejected")}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
              >
                Reject
              </button>
            </div>
          ) : (
            <span className="text-gray-500 font-medium">✔ Done</span>
          );
        },
      },
    ],
    [leaves]
  );

  const table = useReactTable({
    data: leaves,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
   
      <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">Manager Dashboard</h1>
        <div className="flex space-x-6">
          <Link to="/" className="hover:underline">
            Logout
          </Link>
        </div>
      </nav>

      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
            All Leave Requests
          </h2>

       
          <div className="mb-4 flex justify-between items-center">
            <input
              type="text"
              placeholder="Search..."
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse rounded-lg overflow-hidden">
              <thead className="bg-blue-600 text-white">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className="px-4 py-3 text-left cursor-pointer select-none"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getIsSorted() === "asc"
                          ? " 🔼"
                          : header.column.getIsSorted() === "desc"
                          ? " 🔽"
                          : ""}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-4 py-2">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-center text-gray-500 py-4"
                    >
                      No leave requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

     
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className={`px-4 py-2 rounded-md text-white ${
                table.getCanPreviousPage()
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Prev
            </button>
            <span className="text-gray-700">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </span>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className={`px-4 py-2 rounded-md text-white ${
                table.getCanNextPage()
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
