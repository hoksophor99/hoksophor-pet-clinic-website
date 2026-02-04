import React from 'react'
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import User_Content from './User_Content'

export default function Main_Users() {
  return (
    <>
    <Navbar/>
    <div className='flex'> 
       <Sidebar/>
        <main className='flex-1'>
            <User_Content/>
        </main>
    </div>
    </>
  )
}
