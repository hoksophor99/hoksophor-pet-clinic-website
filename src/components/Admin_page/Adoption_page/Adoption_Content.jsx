import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import {pets} from '../../../data/adoption_content'



export default function Adoption_Content() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [breedFilter, setBreedFilter] = useState("All");

  // unique filter values
  const statuses = ["All", ...new Set(pets.map((p) => p.status))];
  const types = ["All", ...new Set(pets.map((p) => p.type))];
  const breeds = ["All", ...new Set(pets.map((p) => p.breed))];

  const statusStyles = {
    Available: "bg-emerald-100 text-emerald-700",
    Reserved: "bg-yellow-100 text-yellow-700",
    Reviewing: "bg-sky-100 text-sky-700",
    Adopted: "bg-gray-200 text-gray-600",
  };

  // 🔍 FILTER LOGIC
  const filteredPets = pets.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || p.status === statusFilter;

    const matchesType =
      typeFilter === "All" || p.type === typeFilter;

    const matchesBreed =
      breedFilter === "All" || p.breed === breedFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesType &&
      matchesBreed
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Filters */}
        <div className="flex flex-col gap-3 mb-6 lg:flex-row lg:items-center">

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border rounded-xl px-4 py-2 text-sm text-gray-600"
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          {/* Type */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-white border rounded-xl px-4 py-2 text-sm text-gray-600"
          >
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          {/* Breed */}
          <select
            value={breedFilter}
            onChange={(e) => setBreedFilter(e.target.value)}
            className="bg-white border rounded-xl px-4 py-2 text-sm text-gray-600"
          >
            {breeds.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>

          {/* Search */}
          <div className="flex items-center gap-2 bg-white border rounded-xl px-4 py-2 text-sm text-gray-400 lg:ml-auto">
            <Search className="w-4 h-4" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name..."
              className="outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Table */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:block bg-white rounded-3xl shadow-sm overflow-x-auto"
            >

          <table className="w-full min-w-[800px] text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Age</th>
                <th className="px-6 py-4 text-left hidden md:table-cell">
                  Type
                </th>
                <th className="px-6 py-4 text-left hidden md:table-cell">
                  Breed
                </th>
                <th className="px-6 py-4 text-left">Size</th>
                <th className="px-6 py-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredPets.map((p, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={p.img}
                      className="w-10 h-10 rounded-full"
                      alt=""
                    />
                    <span className="font-medium">{p.name}</span>
                  </td>

                  <td className="px-6 py-4">{p.age}</td>

                  <td className="px-6 py-4 hidden md:table-cell">
                    {p.type}
                  </td>

                  <td className="px-6 py-4 hidden md:table-cell">
                    {p.breed}
                  </td>

                  <td className="px-6 py-4">{p.size}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${statusStyles[p.status]}`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
            {filteredPets.map((p, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-4 shadow-sm"
                >
                <div className="flex items-center gap-3 mb-3">
                    <img
                    src={p.img}
                    className="w-12 h-12 rounded-full"
                    alt=""
                    />
                    <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.age}</p>
                    </div>

                    <span
                    className={`ml-auto px-3 py-1 rounded-full text-xs ${statusStyles[p.status]}`}
                    >
                    {p.status}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>
                    <span className="text-gray-400">Type</span>
                    <p>{p.type}</p>
                    </div>
                    <div>
                    <span className="text-gray-400">Breed</span>
                    <p>{p.breed}</p>
                    </div>
                    <div>
                    <span className="text-gray-400">Size</span>
                    <p>{p.size}</p>
                    </div>
                </div>
                </motion.div>
            ))}
        </div>


        {/* Empty State */}
        {filteredPets.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No pets found
          </div>
        )}

        {/* Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-white rounded-3xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">
              Adoption Applications
            </h2>
            <button className="text-sm text-emerald-600">
              View All →
            </button>
          </div>

          {["Emma Carter", "Daniel Lee", "Michael Brown"].map(
            (n, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-t border-gray-100 first:border-t-0"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={`https://i.pravatar.cc/40?img=${i + 1}`}
                    className="w-10 h-10 rounded-full"
                    alt=""
                  />
                  <div>
                    <p className="font-medium">{n}</p>
                    <p className="text-xs text-gray-400">
                      Pet Application
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs bg-sky-100 text-sky-700">
                  Reviewing
                </span>
              </div>
            )
          )}
        </motion.div>
      </div>
    </div>
  );
}
