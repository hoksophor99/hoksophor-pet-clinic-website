import React from 'react'
import { motion } from "framer-motion";
import {profiles} from '../../../data/sevice_page'
import {useNavigate} from 'react-router-dom'


// Animation variants
const containerVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariant = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
export default function Feedback() {
  const navigate= useNavigate();
  return (
    <>
        <section className="py-20 px-6 md:px-16">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center text-4xl md:text-5xl font-serif mb-12"
      >
        What Our Customers Say
      </motion.h2>

      {/* Grid */}
      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {profiles.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariant}
            className="bg-[#faf8f5] p-8 rounded-2xl shadow-sm"
          >
            <h3 className="text-xl font-semibold text-[#A0131D] mb-4">
              “{item.title}”
            </h3>

            <p className="text-gray-700 leading-relaxed mb-6">{item.desc}</p>

            <hr className="border-t border-gray-300 mb-6" />

            {/* Profile */}
            <div className="flex items-center gap-4 transition-all duration-300 hover:scale-105 ">
              <img
                src={item.img}
                alt={item.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>

    <section className="w-full py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
        {/* Banner */}
        <div className="relative overflow-hidden rounded-3xl shadow-lg bg-[#faf8f5]">
          <div className="relative px-5 py-8 sm:px-10 sm:py-10">
            {/* Text */}
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-700">
                Not Sure Which Service You Need?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                Contact us today or schedule an appointment for personalized
                advice.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button 
              onClick={()=> navigate('/book')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#589D92] px-6 py-3 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90">
                <span aria-hidden>🐾</span>
                Book Appointment
              </button>

              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-transparent px-6 py-3 text-sm font-medium text-[#589D92] ring-1 ring-[#589D92]/50 hover:bg-white/40 active:bg-white/60">
                <span aria-hidden>💬</span>
                Talk to a Vet
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>

  )
}
