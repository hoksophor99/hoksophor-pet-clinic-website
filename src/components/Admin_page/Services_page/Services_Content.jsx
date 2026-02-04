import {useState, Fragment } from "react";
import { motion } from "framer-motion";
import {services} from '../../../data/services'
import { useNavigate } from "react-router-dom";


export default function Services_Content() {
    const navigate=useNavigate();
    const [view, setView] = useState("week");


  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="mb-5">
            <h1 className="text-2xl font-semibold text-gray-800">Sevices</h1>
            <p className="text-sm text-gray-400">Admin › Sevices</p>
        </div>
        <div className="max-w-7xl mx-auto">

            {/* Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s, i) => {
                    const Icon = s.icon;

                    return (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition"
                    >
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-2xl ${s.bg}`}>
                            <Icon className={`w-6 h-6 ${s.iconColor}`} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">{s.title}</h2>
                            <span
                            className={`inline-flex items-center gap-1 text-xs mt-1 px-2 py-1 rounded-full ${
                                s.status === "Active"
                                ? "bg-emerald-100 text-emerald-600"
                                : "bg-gray-200 text-gray-500"
                            }`}
                            >
                            ● {s.status}
                            </span>
                        </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-500 mb-6">
                        {s.desc}
                        </p>
                        {/* Divider */}
                        <div className="border-t border-gray-200 my-4" />
                        {/* Footer */}
                        <div className="flex items-center justify-between">
                        <button className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
                            <span className="w-5 h-5 flex items-center justify-center rounded-full bg-emerald-100">
                            ✓
                            </span>
                            Edit
                        </button>

                        <button 
                        onClick={()=> navigate('/services/edit')}
                        className="text-sm px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition">
                            Edit →
                        </button>
                        </div>
                    </motion.div>
                    );
                })}
            </div>


            {/* Calendar */}
            <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="mt-10 bg-white rounded-3xl shadow-sm p-5 overflow-x-auto"
            >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-gray-800">Calendar</h2>
                    <div className="flex bg-gray-100 rounded-lg p-1 text-sm">
                        <button
                            onClick={() => setView("week")}
                            className={`px-3 py-1 rounded-md transition ${
                            view === "week"
                                ? "bg-white shadow text-gray-800"
                                : "text-gray-400"
                            }`}
                        >
                            Week
                        </button>

                        <button
                            onClick={() => setView("day")}
                            className={`px-3 py-1 rounded-md transition ${
                            view === "day"
                                ? "bg-white shadow text-gray-800"
                                : "text-gray-400"
                            }`}
                        >
                            Day
                        </button>
                    </div>

            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-[80px_repeat(6,1fr)] min-w-225 text-sm">

                {/* Empty corner */}
                <div />

                {/* Days */}
                {[
                "Mon, Apr 22",
                "Tue, Apr 23",
                "Wed, Apr 24",
                "Thu, Apr 25",
                "Fri, Apr 26",
                "Sat, Apr 27",
                ].map(day => (
                <div
                    key={day}
                    className="pb-3 border-b text-gray-600 font-medium"
                >
                    {day}
                </div>
                ))}

                {/* Time rows */}
                {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"].map(time => (
                <Fragment key={time}>

                    {/* Time */}
                    <div className="pr-2 py-4 text-xs text-gray-400 border-r">
                    {time}
                    </div>

                    {/* Columns */}
                    <div className="border-r border-b p-2">
                    {time === "9:00 AM" && (
                        <div className="bg-emerald-100 text-emerald-700 rounded-xl p-2">
                        <p className="font-medium">Max</p>
                        <p className="text-xs">Dental Checkup</p>
                        <p className="text-[11px] text-emerald-600 mt-1">
                            David Reynolds
                        </p>
                        </div>
                    )}
                    </div>

                    <div className="border-r border-b p-2">
                    {time === "10:00 AM" && (
                        <div className="bg-yellow-100 text-yellow-700 rounded-xl p-2">
                        <p className="font-medium">Milo</p>
                        <p className="text-xs">Ear Cleaning</p>
                        <p className="text-[11px] text-yellow-600 mt-1">
                            Jessica Moore
                        </p>
                        </div>
                    )}
                    </div>

                    <div className="border-r border-b p-2">
                    {time === "11:00 AM" && (
                        <div className="bg-sky-100 text-sky-700 rounded-xl p-2">
                        <p className="font-medium">Buddy</p>
                        <p className="text-xs">Dental Cleaning</p>
                        <p className="text-[11px] text-sky-600 mt-1">
                            Jessica Moore
                        </p>
                        </div>
                    )}
                    </div>

                    <div className="border-r border-b p-2">
                    {time === "11:00 AM" && (
                        <div className="bg-rose-100 text-rose-700 rounded-xl p-2">
                        <p className="font-medium">Ollie</p>
                        <p className="text-xs">Surgery</p>
                        <p className="text-[11px] text-rose-600 mt-1">
                            David Reynolds
                        </p>
                        </div>
                    )}
                    </div>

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
