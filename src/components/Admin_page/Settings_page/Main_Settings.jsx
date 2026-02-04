import React from 'react'
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import Settings_Content from './Settings_Content'

export default function Main_Settings() {
  return (
    <>
    <Navbar/>
    <div className='flex'>
      <Sidebar/>
        <main className='flex-1'>
          <Settings_Content/>
        </main>
    </div>
    </>
  )
}
