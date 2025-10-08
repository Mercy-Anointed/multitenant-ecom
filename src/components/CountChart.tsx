"use client"
import Image from 'next/image';
import React from 'react'
import { 
  RadialBarChart, 
  RadialBar, 
  ResponsiveContainer 
} from 'recharts';
import {FaMale, FaFemale} from "react-icons/fa"

const data = [
  {
    name: 'Total',
    count: 106,
    fill: 'white',
  },
  {
    name: 'Girls',
    count: 53,
    fill: '#FAE27C',
  },
  {
    name: 'Boys',
    count: 53,
    fill: '#C3EBFA',
  },
];



const CountChart = () => {
  return (
    <div className=' relative bg-white rounded-xl w-full h-full p-4'>
        {/* title */}
        <div className='flex justify-between items-center'>
            <h1 className='text-lg font-semibold'>Students</h1>
            <Image src="https://iconsvg.co/icon/08dbb3cd-1244-47bb-84a0-4713bea43f90.svg"
             alt='more' width={20} height={20}/>
        </div>
        {/* charts */}
        <div className='w-full h-[75%]'>
           <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart cx="50%" cy="50%" innerRadius="40%" outerRadius="100%" barSize={32} data={data}>
          <RadialBar
          
            background
            dataKey="count"
          />
         
        </RadialBarChart>
      </ResponsiveContainer>
       <div className="absolute inset-0 flex items-center justify-center">
    <div className="flex items-center -translate-y-6">
      <FaMale className="w-5 h-8 text-[#C3EBFA]" />
      <FaFemale className="w-5 h-8 text-[#FAE27C]" />
    </div>
  </div>
      </div>
     
        {/* bottom */}
        <div className='flex items-center gap-16'>
            <div className='flex flex-col gap-1'>
                <div className='w-5 h-5 bg-lamaSky rounded-full'/>
                    <h1 className='font-bold'>1,234</h1>
                    <h2 className='text-xs text-gray-300'>Boys (55%)</h2>
               
            </div>
            <div className='flex flex-col gap-1'>
                <div className='w-5 h-5 bg-lamaYellow rounded-full'/>
                    <h1 className='font-bold'>1,234</h1>
                    <h2 className='text-xs text-gray-300'>Girls (45%)</h2>
               
            </div>
        </div>
    </div>
  )
}

export default CountChart