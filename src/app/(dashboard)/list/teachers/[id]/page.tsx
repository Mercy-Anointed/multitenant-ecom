import Announcement from '@/components/Announcement'
import BigCalendar from '@/components/BigCalendar'
import { Calendar, CalendarCheck, Droplet, GitBranch, GraduationCap, Mail, Notebook, Phone } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import Perfomance from '@/components/Perfomance'
import FormModal from '@/components/FormModal'

const SingleTeacherPage = () => {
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
                width={300} height={300} className='rounded-full object-cover'/>
              </div>
              <div className='w-2/3 flex flex-col justify-between gap-4'>
              <div className='flex items-center gap-4'>
                  <h1 className='font-semibold text-xl'>Syndney Miracle</h1>
                <FormModal table='teacher' type='update' data={
                 { id: 1,
                  username: "johnsmith",
                  email: "john.smith@example.com",
                  password: "securePass123",
                  firstName: "John",
                  lastName: "Smith",
                  phone: "08012345678",
                  address: "123 Main Street, Lagos",
                  birthday: new Date("1990-05-15"), // ✅ JS Date object
                  bloodType: "O+",
                  sex: "male",
                  img: new File(["dummy"], "profile.png", { type: "image/png" }) // ✅ Fake file
                 }
                }/>
              </div>
                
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
                  <h1 className='font-semibold text-xl'>2</h1>
                  <span className='text-sm text-gray-400'>Branches</span>
                </div>
              </div>
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <Notebook size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>6</h1>
                  <span className='text-sm text-gray-400'>lessons</span>
                </div>
              </div>
              <div className='bg-white w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%] gap-4 p-4 rounded-md flex'>
                <GraduationCap size={24} strokeWidth={2}/>
                <div className=''>
                  <h1 className='font-semibold text-xl'>6</h1>
                  <span className='text-sm text-gray-400'>Classes</span>
                </div>
              </div>
            </div>
          </div>

      {/* bottom */}
      <div className='mt-4 p-4 bg-white rounded-md h-[800px]'>
        <h1>Teacher&apos;s Schedule</h1>
        <BigCalendar/>
      </div>
        </div>

        {/* right */}
        <div className='w-full xl:w-1/3 flex flex-col gap-4'>
          <div className='p-4 rounded-md bg-white'>
            <h1 className='text-xl font-semibold'>Shortcuts</h1>
            <div className='mt-4 gap-4 flex flex-wrap text-xs text-gray-500'>
              <Link href={`/list/classes?supervisorId=${"teacher2"}`} className='p-3 rounded-md bg-lamaSkyLight'>Teacher&apos;s Classes</Link>
              <Link href={`/list/students?teacherId=${"teacher2"}`} className='p-3 rounded-md bg-lamaPurpleLight'>Teacher&apos;s Students</Link>
              <Link href={`/list/lessons?teacherId=${"teacher2"}`} className='p-3 rounded-md bg-lamaYellowLight'>Teacher&apos;s Lessons</Link>
              <Link href={`/list/exams?teacherId=${"teacher2"}`}className='p-3 rounded-md bg-pink-50'>Teacher&apos;s Exams</Link>
              <Link href={`/list/assignments?teacherId=${"teacher2"}`} className='p-3 rounded-md bg-lamaSkyLight'>Teacher&apos;s Assignments</Link>
            </div>
          </div>
          <Perfomance/>
          <Announcement/>
        </div> 
    </div>
  )
}

export default SingleTeacherPage