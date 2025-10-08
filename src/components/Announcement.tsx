import React from 'react'

const Announcement = () => {
  return (
    <div className='bg-white p-4 rounded-md'>
        <div className='flex items-center justify-between'>
            <h1 className='text-xl font-semibold'>Announcement</h1>
            <span className='text-xs text-gray-400'>View all</span>
        </div>
        <div className='gap-4 mt-4 flex flex-col'>
            <div className='bg-lamaSkyLight rounded-md p-4'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-medium'>Lorem ipsum dolor sit amet.</h1>
                    <span className='bg-white rounded-md text-sm text-gray-400 px-1 py-1'>2025-01-01</span>
                </div>
                <p className='text-sm text-gray-400 mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Enim deserunt sequi eligendi laboriosam vel quo!
                </p>
            </div>
            <div className='bg-lamaPurpleLight rounded-md p-4'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-medium'>Lorem ipsum dolor sit amet.</h1>
                    <span className='bg-white rounded-md text-sm text-gray-400 px-1 py-1'>2025-01-01</span>
                </div>
                <p className='text-sm text-gray-400 mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Enim deserunt sequi eligendi laboriosam vel quo!
                </p>
            </div>
            <div className='bg-lamaYellowLight rounded-md p-4'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-medium'>Lorem ipsum dolor sit amet.</h1>
                    <span className='bg-white rounded-md text-sm text-gray-400 px-1 py-1'>2025-01-01</span>
                </div>
                <p className='text-sm text-gray-400 mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Enim deserunt sequi eligendi laboriosam vel quo!
                </p>
            </div>
        </div>
    </div>
  )
}

export default Announcement