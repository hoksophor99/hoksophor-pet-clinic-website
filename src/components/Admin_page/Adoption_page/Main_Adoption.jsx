import React from 'react'
import Sidebar from '../Sidebar'
import Adoption_Content from './Adoption_Content'
import Navbar from '../Navbar'

export default function Main_Adoption() {
  return (
    <>
    <Navbar/>
    <div className='flex'>
      <Sidebar/>
      <main className='flex-1'>
         <Adoption_Content/>
      </main>
    </div>
    </>
  )
}
