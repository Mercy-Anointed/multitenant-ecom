"use client"
import React from 'react'
import Image from 'next/image'


import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'Jan',
    income: 4000,
    expense: 2400,
  },
  {
    name: 'feb',
    income: 3000,
    expense: 1398,
  },
  {
    name: 'Mar',
    income: 2000,
    expense: 9800,
  },
  {
    name: 'April',
    income: 2780,
    expense: 3908,
  },
  {
    name: 'May',
    income: 18900,
    expense: 4800,
  },
  {
    name: 'June',
    income: 2390,
    expense: 3800,
  },
  {
    name: 'July',
    income: 3980,
    expense: 4300,
  },
  {
    name: 'Aug',
    income: 3490,
    expense: 4300,
  },
  {
    name: 'Sep',
    income: 3490,
    expense: 4300,
  },
  {
    name: 'Oct',
    income: 3490,
    expense: 4300,
  },
  {
    name: 'Nov',
    income: 4390,
    expense: 4300,
  },
  {
    name: 'Dec',
    income: 3490,
    expense: 4300,
  },
 
];

const FinanceChart = () => {
  return (
    <div className='w-full rounded-xl bg-white p-4 h-full'>
        <div className='flex justify-between items-center'>
            <h1 className='text-lg font-semibold'>Finance</h1>
            <Image src="https://iconsvg.co/icon/08dbb3cd-1244-47bb-84a0-4713bea43f90.svg"
            alt='more' width={20} height={20}/>
         </div>
          <ResponsiveContainer width="100%" height="100%">
      <LineChart
        width={500}
        height={300}
        data={data}
        margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke='#ddd'/>
        <XAxis dataKey="name" axisLine={false} tick={{fill: "#d1d5db"}} tickLine={false} tickMargin={10}/>
        <YAxis axisLine={false} tick={{fill: "#d1d5db"}} tickLine={false} tickMargin={20}/>
        <Tooltip />
 <Legend align='center' verticalAlign='top' wrapperStyle={{paddingTop:"10px", paddingBottom: "30px"}}/>
        <Line type="monotone" dataKey="income" stroke="#C3EBFA" strokeWidth={5} activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="expense" stroke="#CFCEFF" strokeWidth={5} />
      </LineChart>
    </ResponsiveContainer>
    </div>
  )
}

export default FinanceChart