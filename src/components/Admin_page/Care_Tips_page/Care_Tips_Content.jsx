import { motion } from "framer-motion";
import {articles} from '../../../data/care_tips'
import {ChevronRight,
    UserCircle,
    Search,
    Filter,
    FileText,
    PawPrint,
    ChevronDown,
} from "lucide-react";



export default function Care_Tips_Content() {

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="mb-5">
            <h1 className="text-2xl font-semibold text-gray-800">Care Tips</h1>
            <p className="text-sm text-gray-400">Admin › Care Tips</p>
        </div>
        {/* FILTER BAR */}
        <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="
            bg-white/80 backdrop-blur
            rounded-2xl
            shadow-sm
            p-3
            mb-6
            flex flex-col gap-3
            sm:flex-row sm:items-center sm:gap-4
        "
        >
        {/* All Statuses */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-sm text-gray-600 cursor-pointer hover:bg-gray-200 transition">
            <Filter size={16} />
            <span>All Statuses</span>
            <ChevronDown size={14} className="ml-1 opacity-60" />
        </div>

        {/* All Types */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-sm text-gray-600 cursor-pointer hover:bg-gray-200 transition">
            <FileText size={16} />
            <span>All Types</span>
            <ChevronDown size={14} className="ml-1 opacity-60" />
        </div>

        {/* All Breeds */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-sm text-gray-600 cursor-pointer hover:bg-gray-200 transition">
            <PawPrint size={16} />
            <span>All Breeds</span>
            <ChevronDown size={14} className="ml-1 opacity-60" />
        </div>

        {/* Search */}
        <div className="relative flex-1">
            <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
            type="text"
            placeholder="Search by name..."
            className="
                w-full
                pl-10 pr-4 py-2
                rounded-xl
                bg-gray-100
                text-sm
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-emerald-400
            "
            />
        </div>
        </motion.div>

        {/* TABLE */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/80 backdrop-blur rounded-2xl shadow-sm overflow-x-auto"
        >
            <table className="w-full text-sm">
                {/* HEADER */}
                <thead className="text-gray-500">
                <tr className="border-b border-gray-100">
                    <th className="px-6 py-4 text-left font-medium">Title</th>
                    <th className="px-6 py-4 text-left font-medium">Category</th>
                    <th className="px-6 py-4 text-left font-medium">Status</th>
                    <th className="px-6 py-4 text-left font-medium">Status</th>
                </tr>
                </thead>

                {/* BODY */}
                <tbody>
                {articles.map((a, i) => (
                    <motion.tr
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="
                        group
                        hover:bg-emerald-50/40
                        transition
                    "
                    >
                    {/* TITLE */}
                    <td className="px-6 py-4 flex items-center gap-3 text-gray-800 font-medium">
                        <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                        🐾
                        </span>
                        {a.title}
                    </td>

                    {/* CATEGORY */}
                    <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                        {a.category}
                        </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4">
                        <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                            a.status === "Published"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                        >
                        {a.status}
                        </span>
                    </td>

                    {/* AVAILABILITY */}
                    <td className="px-6 py-4">
                        <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                            a.availability === "Available"
                            ? "bg-emerald-100 text-emerald-700"
                            : a.availability === "Reviewing"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                        >
                        {a.availability}
                        </span>
                    </td>
                    </motion.tr>
                ))}
                </tbody>
            </table>
        </motion.div>
        
        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* ARTICLES LIST */}
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Articles</h3>
            <button className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1">
                View All <ChevronRight size={14} />
            </button>
            </div>

            {/* List */}
            <ul className="space-y-4 text-sm">
            {[
                { name: "Emma Carter", pet: "Ollie", color: "emerald" },
                { name: "Daniel Lee", pet: "Luna", color: "blue" },
                { name: "Michael Brown", pet: "Buster", color: "amber" },
            ].map((item, i) => (
                <li key={i} className="flex items-center justify-between">
                <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                    <PawPrint size={12} /> {item.pet}
                    </p>
                </div>

                <span
                    className={`px-3 py-1 rounded-full text-xs font-medium bg-${item.color}-100 text-${item.color}-700`}
                >
                    {item.pet}
                </span>
                </li>
            ))}
            </ul>
        </motion.div>

        {/* ADOPTION APPLICATIONS */}
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm"
        >
            <h3 className="font-semibold text-gray-800 mb-4">
            Adoption Applications
            </h3>

            <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <UserCircle size={36} className="text-gray-300" />
                <div>
                <p className="font-medium text-gray-800 text-sm">
                    Emma Carter
                </p>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                    <PawPrint size={12} /> Ollie
                </p>
                </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                Reviewing
            </span>
            </div>
        </motion.div>

        {/* FEATURED ARTICLE */}
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur rounded-2xl overflow-hidden shadow-sm"
        >
            <img
            src="https://images.unsplash.com/photo-1601758123927-196d2b46bdf8"
            alt="Puppy"
            className="h-40 w-full object-cover"
            />

            <div className="p-4">
            <h3 className="font-semibold text-gray-800 mb-1">
                How to Train Your New Puppy
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
                Bringing home a new puppy is an exciting adventure! Here are some
                essential tips to help you train your new furry friend and build
                a strong bond from the start.
            </p>
            </div>
        </motion.div>
        </div>

    </div>
  );
}
