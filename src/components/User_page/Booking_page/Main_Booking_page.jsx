import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import Booking_Hero from './Booking_Hero'
import Booking_SelectService from './Booking_SelectService'



export default function Main_Booking_page() {
  return (
    <>
    <Navbar/>
      <main className="relative overflow-hidden bg-[#F7FBFA]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="absolute left-1/3 -bottom-28 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />
        </div>
        <div className="relative">
          <Booking_Hero/>
          <Booking_SelectService/>
        </div>
      </main>  
    <Footer/>
    </>

  )
}
