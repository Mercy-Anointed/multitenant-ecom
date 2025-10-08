import BigCalendar from '@/components/BigCalendar'
import Announcement from '@/components/Announcement'
import React from 'react'

const ParentPage = () => {
  return (
    <div className='flex flex-1 flex-col xl:flex-row gap-4 p-4'>
      {/* left */}
      <div className='w-full xl:w-2/3'>
        <div className='bg-white h-full p-4 rounded-md'>
          <h1 className='text-lg font-semibold'>Schedule (John Doe)</h1>
          <BigCalendar/>
        </div>
      </div>

      {/* right */}
      <div className='w-full xl:w-1/3 flex flex-col gap-8'>
        <Announcement/>
      </div>
    </div>
  )
}

export default ParentPage