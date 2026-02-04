import React from 'react'
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import Appointments_Content from './Appointments_Content'


export default function Main_Appointments() {
  return (
    <>
    <Navbar/>
    <div className='flex'>
      <Sidebar/>
      <main className="flex-1">
          <Appointments_Content/>
      </main>
    </div>
    
    </>
  )
}
