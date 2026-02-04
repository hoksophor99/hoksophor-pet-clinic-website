import { useState, Fragment } from "react";
import { motion } from "framer-motion";
import {  Search } from "lucide-react";
import {appointments} from '../../../data/appointments'


export default function Appointments_Content() {
  const [view, setView] = useState("week");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  // FILTER LOGIC
  const filteredAppointments = appointments.filter((a) => {
    const matchesSearch =
      a.customer.toLowerCase().includes(search.toLowerCase()) ||
      a.pet.toLowerCase().includes(search.toLowerCase()) ||
      a.service.toLowerCase().includes(search.toLowerCase()) ||
      a.vet.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || a.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusStyles = {
    Confirmed: "bg-emerald-100 text-emerald-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Cancelled: "bg-rose-100 text-rose-600",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Appointments
          </h1>
          <p className="text-sm text-gray-400">
            Admin › Appointments
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Status Filter */}
          <div className="flex gap-2">
            {["All", "Confirmed", "Pending", "Cancelled"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-xl text-sm border transition ${
                  statusFilter === s
                    ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                    : "bg-white text-gray-600"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 bg-white border rounded-xl px-4 py-2 text-sm text-gray-400 w-full sm:w-64">
            <Search className="w-4 h-4" />
            <input
              type="text"
              placeholder="Search appointments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none"
            />
          </div>
        </div>

        {/* TABLE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-white rounded-3xl shadow-sm overflow-x-auto"
        >
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-4 text-left">Customer</th>
                <th className="px-6 py-4 text-left">Pet</th>
                <th className="px-6 py-4 text-left hidden md:table-cell">
                  Service
                </th>
                <th className="px-6 py-4 text-left hidden lg:table-cell">
                  Vet
                </th>
                <th className="px-6 py-4 text-left">Date & Time</th>
                <th className="px-6 py-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((a, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={a.avatar}
                      className="w-8 h-8 rounded-full"
                      alt=""
                    />
                    <div>
                      <p className="font-medium">{a.customer}</p>
                      <p className="text-xs text-gray-400 md:hidden">
                        {a.service}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={a.petImg}
                      className="w-12 h-8 rounded-lg object-cover"
                      alt=""
                    />
                    <div>
                      <p className="font-medium">{a.pet}</p>
                      <p className="text-xs text-gray-400">{a.breed}</p>
                    </div>
                  </td>

                  <td className="px-6 py-4 hidden md:table-cell">
                    {a.service}
                  </td>

                  <td className="px-6 py-4 hidden lg:table-cell">
                    {a.vet}
                  </td>

                  <td className="px-6 py-4">{a.datetime}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${statusStyles[a.status]}`}
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* EMPTY STATE */}
        {filteredAppointments.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No appointments found
          </div>
        )}

        {/* CALENDAR (SINGLE, CORRECT ONE) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
          className="mt-10 bg-white rounded-3xl shadow-sm p-5 overflow-x-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-gray-800">Calendar</h2>
            <div className="flex bg-gray-100 rounded-lg p-1 text-sm">
              <button
                onClick={() => setView("week")}
                className={`px-3 py-1 rounded-md ${
                  view === "week"
                    ? "bg-white shadow text-gray-800"
                    : "text-gray-400"
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setView("day")}
                className={`px-3 py-1 rounded-md ${
                  view === "day"
                    ? "bg-white shadow text-gray-800"
                    : "text-gray-400"
                }`}
              >
                Day
              </button>
            </div>
          </div>

          <div className="grid grid-cols-[80px_repeat(6,1fr)] min-w-[900px] text-sm">
            <div />
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="pb-3 border-b text-gray-600 font-medium"
              >
                {d}
              </div>
            ))}

            {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"].map((time) => (
              <Fragment key={time}>
                <div className="pr-2 py-4 text-xs text-gray-400 border-r">
                  {time}
                </div>
                <div className="border-r border-b p-2" />
                <div className="border-r border-b p-2" />
                <div className="border-r border-b p-2" />
                <div className="border-r border-b p-2" />
                <div className="border-r border-b p-2" />
                <div className="border-b p-2" />
              </Fragment>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
