import React from 'react'
import { Link } from 'react-router-dom';

const Start = () => {
  return (
    <div >
        <div className='bg-cover bg-bottom bg-[url(https://images.unsplash.com/photo-1619059558110-c45be64b73ae?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] w-full h-screen pt-5   flex justify-between flex-col'>
            <img className='w-14 ml-8 ' src="https://plus.unsplash.com/premium_vector-1689096604858-a64c689514aa?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <div className='bg-white px-4 py-4'>
            <h2 className='font-bold text-3xl'>Get stated with Uber</h2>
            <Link to="/login" className='flex items-center justify-center  w-full bg-black text-white py-3 rounded mt-3'>Continue</Link>
            </div>
        </div>
   
    </div>
  )
}

export default Start
