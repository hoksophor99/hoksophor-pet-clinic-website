import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Phone, MoreHorizontal } from "lucide-react";
import { customers } from '../../../data/user'
import Profile from '../../../assets/image/Profile.png'



export default function User_Content() {
  const [search, setSearch] = useState("");



  /* 🔍 FILTER LOGIC */
  const filteredCustomers = customers.filter((c) => {
    const query = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(query) ||
      c.pet.toLowerCase().includes(query) ||
      c.phone.includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mb-5">
          <h1 className="text-2xl font-semibold text-gray-800">User</h1>
          <p className="text-sm text-gray-400">Admin › user</p>
      </div>
      {/* SEARCH */}
      <div className="relative mb-6 max-w-xl">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={16}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email..."
          className="
            w-full pl-10 pr-4 py-3
            rounded-2xl
            bg-white shadow-sm
            text-sm
            focus:outline-none
            focus:ring-2
            focus:ring-emerald-400
          "
        />
      </div>

      {/* TABLE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur rounded-2xl shadow-sm overflow-x-auto"
      >
        <table className="w-full text-sm">
          <thead className="text-gray-500 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">Customer</th>
              <th className="px-6 py-4 text-left">Contact</th>
              <th className="px-6 py-4 text-left">Pets</th>
              <th className="px-6 py-4 text-left">Last Appointment</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-10 text-center text-gray-400"
                >
                  No customers found
                </td>
              </tr>
            )}

            {filteredCustomers.map((c, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-gray-100 hover:bg-emerald-50/40 transition"
              >
                {/* CUSTOMER */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.pet}</p>
                    </div>
                  </div>
                </td>

                {/* CONTACT */}
                <td className="px-6 py-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Phone size={14} />
                    {c.phone}
                  </div>
                </td>

                {/* PETS */}
                <td className="px-6 py-4 text-gray-700">{c.pets}</td>

                {/* DATE */}
                <td className="px-6 py-4 text-gray-600">{c.date}</td>

                {/* ACTION */}
                <td className="px-6 py-4 text-right">
                  <MoreHorizontal
                    size={18}
                    className="text-gray-400 cursor-pointer"
                  />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* BOTTOM SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* CUSTOMER LIST */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm"
        >
          <h3 className="font-semibold mb-4">Customer List</h3>

          <ul className="space-y-4">
            {filteredCustomers.slice(0, 3).map((c, i) => (
              <li key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={c.avatar}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {c.name}
                    </p>
                    <p className="text-xs text-gray-400">{c.pet}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{c.phone}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* FEATURE CARD */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="lg:col-span-2 bg-white/80 backdrop-blur rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row"
        >
          <img
            src={Profile}
            className="h-48 md:h-auto md:w-1/2 object-cover"
          />
          <div className="p-5">
            <h3 className="font-semibold text-lg mb-1">
              Max <span className="text-sm text-gray-400">‹ 3.2 years</span>
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Emily Johnson, 376 mrs
            </p>

            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs">
                September
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs">
                Golden Retriever
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
