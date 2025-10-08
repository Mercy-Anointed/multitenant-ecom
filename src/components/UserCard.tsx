import Image from 'next/image'
import React from 'react'

const UserCard = ({type}:{type:string}) => {
  return (
    <div className='rounded-2xl odd:bg-lamaPurple even:bg-lamaYellow p-4 
    flex-1 min-w-[130px]'>
        <div className='flex items-center justify-between'>
            <span className='bg-white text-[10px] text-green-600 py-1 px-2 rounded-full'>2025/28</span>
            <Image src="https://iconsvg.co/icon/08dbb3cd-1244-47bb-84a0-4713bea43f90.svg"
             alt='more' width={20} height={20} />
        </div>
        <h1 className='text-2xl font-semibold my-4'>1,234</h1>
        <h2 className='capitalize text-sm text-gray-500 font-medium'>{type}s</h2>
    </div>
  )
}

export default UserCard