import { useEffect, useMemo } from "react";
import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";

export function HrLeavesPage() {
  const [leaves, setLeaves] = useState([]);
  const token = localStorage.getItem("token");

  // React Hook Form
  const { register, handleSubmit, watch, reset } = useForm({
    defaultValues: { employeeId: "" },
  });
  const employeeId = watch("employeeId");

  // Fetch all leaves
  const fetchAllLeaves = async () => {
    try {
      const res = await axios.get("http://localhost:3000/user/leaveReport", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = Array.isArray(res.data) ? res.data : res.data?.data || [];
      setLeaves(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch leaves");
    }
  };

  useEffect(() => {
    fetchAllLeaves();
  }, []);

  // Filter leaves by employee ID
  const filteredLeaves = useMemo(() => {
    if (!employeeId) return leaves;
    return leaves.filter((leave) => leave.user?.id === Number(employeeId));
  }, [employeeId, leaves]);

  // TanStack Table columns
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
      {
        accessorKey: "startDate",
        header: "Start Date",
        cell: ({ row }) =>
          new Date(row.original.startDate).toLocaleDateString(),
      },
      {
        accessorKey: "endDate",
        header: "End Date",
        cell: ({ row }) =>
          new Date(row.original.endDate).toLocaleDateString(),
      },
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
    ],
    [leaves]
  );

  // TanStack Table instance
  const table = useReactTable({
    data: filteredLeaves,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">HR Dashboard</h1>

      {/* Filter Form */}
      <form
        onSubmit={handleSubmit(() => {})}
        className="flex items-center space-x-4"
      >
        <input
          type="number"
          placeholder="Enter employee ID"
          {...register("employeeId")}
          className="p-2 border rounded"
        />
        <button
          type="button"
          onClick={() => reset({ employeeId: "" })}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Show All Leaves
        </button>
      </form>

      {/* TanStack Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full">
          <thead className="bg-blue-600 text-white">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="px-4 py-2 text-left cursor-pointer select-none"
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
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-4">
                  No leaves found
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4 space-x-4">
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
  );
}
