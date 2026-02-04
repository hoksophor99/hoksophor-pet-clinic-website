import { motion } from "framer-motion";
import {settings} from '../../../data/setting'


export default function Settings_Content() {

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {settings.map((section, i) => {
          const Icon = section.icon;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="
                bg-white/80 backdrop-blur
                rounded-2xl
                p-5
                shadow-sm
                cursor-pointer
              "
            >
              {/* HEADER */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-gray-800">
                  {section.title}
                </h3>
              </div>

              {/* LINKS */}
              <ul className="space-y-2 text-sm text-gray-600">
                {section.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 hover:text-emerald-600 transition"
                  >
                    <span className="text-emerald-400">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  )
}
