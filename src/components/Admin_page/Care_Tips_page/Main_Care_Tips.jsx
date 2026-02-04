import React from 'react'
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import Care_Tips_Content from './Care_Tips_Content'

export default function Main_Care_Tips() {
  return (
  <>
  <Navbar/>
  <div className='flex'>
    <Sidebar/>
        <main className='flex-1'>
          <Care_Tips_Content/>
        </main>
  </div>
  </>
  )
}
