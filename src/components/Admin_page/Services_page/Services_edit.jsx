import { useState } from "react";
import { Plus } from "lucide-react";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";

export default function Services_edit() {
  const [active, setActive] = useState(false);

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10">
          <div className=" bg-white rounded-3xl shadow-sm p-6">

            {/* Header */}
            <h2 className="text-lg font-semibold mb-6">Edit Service</h2>

            {/* Form */}
            <div className="space-y-4">

              {/* Name */}
              <div>
                <label className="text-sm text-gray-500">Name</label>
                <input
                  defaultValue="Emergency Care"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-sm text-gray-500">Description</label>
                <textarea
                  rows={2}
                  defaultValue="Urgent exams, treatment, and support when it matters."
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm resize-none focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="text-sm text-gray-500">Duration</label>
                <input
                  defaultValue="30 min"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm"
                />
              </div>

              {/* Price Range */}
              <div>
                <label className="text-sm text-gray-500">Price Range</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    placeholder="$"
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
                  />
                  <span className="text-gray-400">—</span>
                  <input
                    placeholder="$"
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-sm text-gray-500">Category</label>
                <button className="mt-1 flex w-full items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm">
                  <Plus className="w-4 h-4 text-emerald-500" />
                  Emergency
                </button>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-gray-500">Inactive</span>
                <button
                  onClick={() => setActive(!active)}
                  className={`w-10 h-6 rounded-full transition ${
                    active ? "bg-emerald-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow transition transform ${
                      active ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex gap-3">
              <button className="flex-1 rounded-xl bg-emerald-500 text-white py-2 text-sm font-medium hover:bg-emerald-600 transition">
                Save Changes
              </button>
              <button className="flex-1 rounded-xl border border-gray-200 py-2 text-sm text-gray-500">
                Cancel
              </button>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
