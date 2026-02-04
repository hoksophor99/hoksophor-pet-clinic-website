import React from 'react'
import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-teal-50 via-white to-teal-100 relative overflow-hidden">
    {/* background paws */}
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,#9ad9c6_0,transparent_40%),radial-gradient(circle_at_80%_70%,#9ad9c6_0,transparent_40%)]" />
        <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md mx-4 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8"
        >
            {/* header */}
            <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold text-teal-600 flex items-center justify-center gap-2">
            <PawPrint /> Paws & Care
            </h1>
            <h2 className="text-lg font-medium text-gray-700 mt-2">Admin Login</h2>
            <p className="text-sm text-gray-500">Sign in to manage the clinic.</p>
            </div>


            {/* form */}
            <form className="space-y-4">
            <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
            type="email"
            placeholder="Email"
            className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            </div>


            <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            </div>


            <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="accent-teal-500" /> Remember me
            </label>
            <a href="#" className="text-teal-600 hover:underline">
            Forgot password?
            </a>
            </div>


            <motion.button
            onClick={()=>navigate("/dashboard")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-teal-600 text-white py-2 rounded-lg font-medium shadow-md hover:bg-teal-700 transition"
            >
            Login
            </motion.button>
            </form>


            <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <a href="#" className="text-teal-600 font-medium hover:underline">
            Sign up →
            </a>
            </p>


            <p className="text-xs text-center text-gray-400 mt-4">
            By signing in, you agree to our Terms of Service and Privacy Policy.
            </p>
        </motion.div>
    </div>
  )
}
