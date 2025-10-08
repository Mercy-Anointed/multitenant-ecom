import TableSearch from '@/components/TableSearch'
import React from 'react'
import {  SlidersHorizontal, ChevronsUpDown ,  } from 'lucide-react'
import Pagination from '@/components/Pagination'
import Table from '@/components/Table'
import {   lessonsData,  role } from '@/lib/data'
import FormModal from '@/components/FormModal'
import { Class, Lesson, Prisma, Subject, Teacher } from '@prisma/client'
import prisma from '@/lib/prisma'
import { ITEM_PER_PAGE } from '@/lib/settings'

// type Lesson = {
//     id: number;
//     subject: string;
//     class: string;
//     teacher: string;
   
// }

type LessonList = Lesson & {subject: Subject} & {class: Class} & {teacher: Teacher}
const columns = [
  {
    header: "Subject Name", 
    accessor: "name"},
  {
    header: "Class", 
    accessor: "class", 
  },
  {header: "Teacher", 
    accessor: "teacher",
    className: "hidden md:table-cell"
},
  {header: "Actions", 
    accessor: "action",
},
]

    const renderRow = (item: LessonList) => (
        <tr key={item.id} className='border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
            <td className='flex items-center gap-4 p-4'>{item.subject.name}</td>
            <td >{item.class.name}</td>
             <td className='hidden md:table-cell'>{item.teacher.name + " " + item.teacher.surname}</td>
             <td>
                <div className='flex items-center gap-2'>
                  
                    {role === "admin" && (
                    <>
                    <FormModal table='lesson' type='update' data={item}/>
                    <FormModal table='lesson' type='delete' id={item.id}/>
                    </>
                    )}
                </div>
             </td>
        </tr>
    )

const LessonListPage = async ({
        
          searchParams,
        }: {
          searchParams: {[key: string]: string | undefined};
        }) => {
          const {page, ...queryParams} = searchParams;
        
          const p = page ? parseInt(page) : 1;
        
          // url params condition
          const query: Prisma.LessonWhereInput = {}
          if (queryParams){
            for (const [key, value] of Object.entries(queryParams)){
              if (value !== undefined){
                  switch(key) {
                    case "classId" : 
                    query.classId = parseInt(value)
                    break;
                    case "teacherId" : 
                    query.teacherId = value
                    break;
                    case "search": 
                    query.OR = [
                      {subject: {name: {contains: value, mode: "insensitive"}}},
                      {teacher: {name: {contains: value, mode: "insensitive"}}},
                    ];
                    break;
                    default: 
                    break;
                 }     
                }
             
            }
          }
           const [data, count] = await prisma.$transaction([
             prisma.lesson.findMany({
              where: query,
            include: {
              subject: {select: {name: true}},
              class: {select: {name: true}},
              teacher: {select: {name: true, surname: true
              }},
            },
            take: ITEM_PER_PAGE,
            skip: ITEM_PER_PAGE *(p -1),
           }),
            prisma.lesson.count({where: query}),
           ])

  return (
    <div className='flex-1 bg-white rounded-md p-4 m-4 mt-0'>
        {/* top */}
        <div className='flex items-center justify-between'>
            <h1 className='hidden md:block font-semibold text-lg'>All Lessons</h1>
            <div className='flex flex-col 
            md:flex-row items-center gap-4 w-full md:w-auto'>
               <TableSearch/>
                <div className='flex gap-4 self-end items-center'>
                 <button className='w-8 h-8 flex items-center justify-center bg-lamaYellow rounded-full '>
                     <SlidersHorizontal size={15} />
                 </button>
                 <button className='w-8 h-8 flex items-center justify-center bg-lamaYellow rounded-full '>
                     <ChevronsUpDown size={20} stroke="black" />
                 </button>
                 {role === "admin" && (
                 
                    <FormModal table='lesson' type='create' />
                
                 )}
                </div> 
            </div>
        </div>

       
       
         {/* list */}
        <Table columns={columns} renderRow ={renderRow} data={data}/>
        {/* pagination */}
        <Pagination page={p} count={count}/>
       
    </div>
  )
}

export default LessonListPage