import React from "react";
import { motion } from "framer-motion";
import {barData,pieData,adoptions,bookings,stats } from '../../../data/dashboard'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";





export default function Dashboard() {
  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  };
const colors = ["#6FCF97", "#F2C94C", "#F299C2", "#AEE1CF"];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      
      {/* Dashboard Content */}
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-400">Admin › Dashboard</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.45, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="bg-white p-5 rounded-xl shadow-sm space-y-2"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}
                >
                  <Icon size={20} />
                </div>
                <p className="text-sm text-gray-500">{card.title}</p>
                <p className="text-2xl font-semibold text-gray-800">
                  {card.value}
                </p>
                <p className="text-xs text-gray-400">{card.subtitle}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart Card */}
          <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-sm p-4"
          >
          <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} barSize={36}>
          <XAxis
          dataKey="name"
          tick={{ fontSize: 12 }}
          interval={0}
          />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
          {barData.map((_, index) => (
          <Cell key={index} fill={colors[index]} />
          ))}
          </Bar>
          </BarChart>
          </ResponsiveContainer>
          </div>
          </motion.div>


          {/* Donut Chart Card */}
          <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm p-4 flex flex-col lg:flex-row items-center gap-4"
          >
          <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
          <PieChart>
          <Pie
          data={pieData}
          dataKey="value"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={2}
          >
          {pieData.map((_, index) => (
          <Cell key={index} fill={colors[index]} />
          ))}
          </Pie>
          <Tooltip />
          </PieChart>
          </ResponsiveContainer>
          </div>


          {/* Legend */}
          <div className="space-y-3 text-sm">
          {pieData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
          <span
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: colors[index] }}
          />
          <span className="text-gray-600">{item.name}</span>
          </div>
          ))}
          </div>
          </motion.div>
        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Latest Bookings */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-5 py-4">
              <h2 className="font-semibold text-gray-800">Latest Bookings</h2>
              <span className="text-sm text-emerald-600 cursor-pointer">
                View All →
              </span>
            </div>

            {/* Table (Desktop) */}
            <div className="hidden md:block ">
              <table className="w-full text-sm ">
                <thead className="text-[#606873] bg-[#F4F5F7] shadow-sm">
                  <tr>
                    <th className="text-left px-5 py-3">Appointment</th>
                    <th className="text-left px-5 py-3">Pet</th>
                    <th className="text-left px-5 py-3">Service</th>
                    <th className="text-left px-5 py-3">Time</th>
                    <th className="text-left px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((b, i) => (
                    <motion.tr
                      key={i}
                      whileHover={{ backgroundColor: "#f9fafb" }}
                      className="shadow-sm last:border-none"
                    >
                      {/* Appointment */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={b.avatar}
                            className="w-9 h-9 rounded-full"
                            alt=""
                          />
                          <div>
                            <p className="font-medium text-gray-800">{b.name}</p>
                            <p className="text-xs text-gray-400">
                              {b.pet} · {b.breed}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Pet */}
                      <td className="px-5 py-4">
                        <img
                          src={b.petImage}
                          className="w-12 h-12 rounded-lg object-cover"
                          alt=""
                        />
                      </td>

                      {/* Service */}
                      <td className="px-5 py-4 text-gray-600">{b.service}</td>

                      {/* Time */}
                      <td className="px-5 py-4 text-gray-600">{b.time}</td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${
                            b.status === "Confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y">
              {adoptions.map((b, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.01 }}
                  className="p-4 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img src={b.avatar} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-800">{b.name}</p>
                      <p className="text-xs text-gray-400">
                        {b.pet} · {b.breed}
                      </p>
                    </div>

                    {/* ✅ FIXED: div instead of td */}
                    <div className="px-5 py-4">
                      <img
                        src={b.petImage}
                        className="w-12 h-12 rounded-lg object-cover"
                        alt=""
                      />
                    </div>
                  </div>

                  <span
                    className={`inline-block text-xs px-3 py-1 rounded-full ${
                      b.status === "Confirmed"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </motion.div>
              ))}
            </div>

          </motion.div>

          {/* Recent Adoptions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-5 py-4">
              <h2 className="font-semibold text-gray-800">Recent Adoption Application</h2>
              <span className="text-sm text-emerald-600 cursor-pointer">
                View All →
              </span>
            </div>

            {/* Table (Desktop) */}
            <div className="hidden md:block ">
              <table className="w-full text-sm ">
                <thead className="text-[#606873] bg-[#F4F5F7] shadow-sm">
                  <tr>
                    <th className="text-left px-5 py-3">Appointment</th>
                    <th className="text-left px-5 py-3">Pet</th>
                    <th className="text-left px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {adoptions.map((b, i) => (
                    <motion.tr
                      key={i}
                      whileHover={{ backgroundColor: "#f9fafb" }}
                      className="shadow-sm last:border-none"
                    >
                      {/* Appointment */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={b.avatar}
                            className="w-9 h-9 rounded-full"
                            alt=""
                          />
                          <div>
                            <p className="font-medium text-gray-800">{b.name}</p>
                            <p className="text-xs text-gray-400">
                              {b.pet} · {b.breed}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Pet */}
                      <td className="px-5 py-4">
                        <img
                          src={b.petImage}
                          className="w-12 h-12 rounded-lg object-cover"
                          alt=""
                        />
                      </td>
                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${
                            b.status === "Confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

           
            {/* Mobile Cards */}
            <div className="md:hidden divide-y">
              {adoptions.map((b, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.01 }}
                  className="p-4 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img src={b.avatar} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-800">{b.name}</p>
                      <p className="text-xs text-gray-400">
                        {b.pet} · {b.breed}
                      </p>
                    </div>

                    {/* ✅ FIXED: div instead of td */}
                    <div className="px-5 py-4">
                      <img
                        src={b.petImage}
                        className="w-12 h-12 rounded-lg object-cover"
                        alt=""
                      />
                    </div>
                  </div>

                  <span
                    className={`inline-block text-xs px-3 py-1 rounded-full ${
                      b.status === "Confirmed"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </motion.div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
