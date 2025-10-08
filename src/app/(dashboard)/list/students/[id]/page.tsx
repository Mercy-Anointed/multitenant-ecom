import Announcement from '@/components/Announcement'
import BigCalendar from '@/components/BigCalendar'
import { Calendar, CalendarCheck, Droplet, GitBranch, GraduationCap, Mail, Notebook, Phone } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import Perfomance from '@/components/Perfomance'

const SingleStudentPage = () => {
  return (
    <div className='flex-1 p-4 flex flex-col gap-4 xl:flex-row'> 
        {/* left */}
      <div className='w-full xl:w-2/3'>
          {/* l top */}
          <div className='flex flex-col lg:flex-row gap-4'>
            {/* user card info */}
            <div className='bg-lamaSky py-6 px-4 rounded-md flex-1 flex gap-4'>
              <div className='w-1/3'>
                <Image src="https://randomuser.me/api/portraits/men/19.jpg" alt='' 
                width={36} height={36} className='rounded-full object-cover'/>
              </div>
              <div className='w-2/3 flex flex-col justify-between gap-4'>
                <h1 className='font-semibold text-xl'></h1>
                <p className='text-sm text-gray-500'>Lorem, ipsum dolor sit amet consectetur
                   adipisicing elit. Veniam, dolores.
                </p>
                <div className='flex items-center justify-between flex-wrap gap-2 font-medium text-xs'>
                  <div className='w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2'>
                    <Droplet size={24} strokeWidth={2}/>
                    <span>A+</span>
                  </div>
                  <div className='w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2'>
                    <Calendar size={24} strokeWidth={2}/>
                    <span>January 2025</span>
                  </div>
                  <div className='w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2'>
                    <Mail size={24} strokeWidth={2}/>
                    <span>user@gmail.com</span>
                  </div>
                  <div className='w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2'>
                    <Phone size={24} strokeWidth={2}/>
                    <span>+1 234 567</span>
                  </div>
                </div>
              </div>
            </div>

            {/* small cards */}
            <div className='flex-1 flex gap-4 flex-wrap justify-between'>
              {/* card */}
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <CalendarCheck size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>90%</h1>
                  <span className='text-sm text-gray-400'>Attendance</span>
                </div>
              </div>
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <GitBranch size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>6th</h1>
                  <span className='text-sm text-gray-400'>Grade</span>
                </div>
              </div>
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <Notebook size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>18</h1>
                  <span className='text-sm text-gray-400'>lessons</span>
                </div>
              </div>
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <GraduationCap size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>6A</h1>
                  <span className='text-sm text-gray-400'>Class</span>
                </div>
              </div>
            </div>
          </div>

      {/* bottom */}
      <div className='mt-4 p-4 bg-white rounded-md h-[800px]'>
        <h1>Student&apos;s Schedule</h1>
        <BigCalendar/>
      </div>
        </div>

        {/* right */}
        <div className='w-full xl:w-1/3 flex flex-col gap-4'>
          <div className='p-4 rounded-md bg-white'>
            <h1 className='text-xl font-semibold'>Shortcuts</h1>
            <div className='mt-4 gap-4 flex flex-wrap text-xs text-gray-500'>
              <Link href={`/list/lessons?classId=${2}`} className='p-3 rounded-md bg-lamaSkyLight'>Student&apos;s Lessons</Link>
              <Link href={`/list/teachers?classId=${2}`} className='p-3 rounded-md bg-lamaPurpleLight'>
              Student&apos;s Teachers
              </Link>
              <Link href={`/list/exams?classId=${2}`} className='p-3 rounded-md bg-lamaYellowLight'>Student&apos;s Exams</Link>
              <Link href={`/list/assignments?classId=${2}`} className='p-3 rounded-md bg-pink-50'>Student&apos;s Assignments</Link>
              <Link href={`/list/results?classId=${2}`} className='p-3 rounded-md bg-lamaSkyLight'>Student&apos;s Results</Link>
            </div>
          </div>
          <Perfomance/>
          <Announcement/>
        </div> 
    </div>
  )
}

export default SingleStudentPage