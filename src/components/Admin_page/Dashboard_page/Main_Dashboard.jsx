import React from 'react'
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import Dashboard_Content from './Dashboard_Content'

export default function Main_Dashboard() {
  return (
    <>
    <Navbar/>
    <div className='flex'>
      <Sidebar/>
      <main className="flex-1">
          <Dashboard_Content/>
      </main>
    </div>
    
    </>
  )
}
