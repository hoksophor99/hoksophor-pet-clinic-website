import React from 'react'
import Sidebar from '../Sidebar'
import Navbar from '../Navbar'
import Services_Content from './Services_Content'


export default function Main_Services() {
  return (
  <>
  <Navbar/>
  <div className='flex'>
    <Sidebar/>
    <main className='flex-1'>
      <Services_Content/>
    </main>
  </div>
  </>
  )
}
