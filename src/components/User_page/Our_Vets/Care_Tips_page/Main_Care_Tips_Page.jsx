import React from 'react'
import Navbar from '../../Navbar'
import Footer from '../../Footer'
import Hero_care_tips from './Hero_care_tips'
import Care_tips from './Care_tips'

export default function Main_Care_Tips_Page() {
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
          <Hero_care_tips/>
          <Care_tips/>
        </div>
      </main>   
    <Footer/>
    </>

  )
}
