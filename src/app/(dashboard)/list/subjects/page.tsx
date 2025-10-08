import TableSearch from '@/components/TableSearch'
import React from 'react'
import {  SlidersHorizontal, ChevronsUpDown , } from 'lucide-react'
import Pagination from '@/components/Pagination'
import Table from '@/components/Table'
import {  role } from '@/lib/data'
import FormModal from '@/components/FormModal'
import prisma from '@/lib/prisma'
import { Prisma, Subject, Teacher } from '@prisma/client'
import { ITEM_PER_PAGE } from '@/lib/settings'

// type Subject = {
//     id: number;
//     name: string;
//     teachers: string[];
// }

type SubjectList = Subject & {teachers : Teacher[]}

const columns = [
  {
    header: "Subject Names", 
    accessor: "name"},
  {
    header: "Teachers", 
    accessor: "teacher", 
    className: "hidden md:table-cell"
  },
  {header: "Actions", 
    accessor: "action",
},
]

  const renderRow = (item: SubjectList) => (
        <tr key={item.id} className='border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
            <td className='flex items-center gap-4 p-4'> {item.name}</td>
            <td className='hidden md:table-cell'>{item.teachers.map(teacher=>teacher.name).join(",")}</td>
            
             <td>
                <div className='flex items-center gap-2'>
                    {role === "admin" && (
                       <>
                    <FormModal table='result' type='update' data={item}/>
                    <FormModal table='result' type='delete' id={item.id}/>
                    </>
                    )}
                </div>
             </td>
        </tr>
    )

const SubjectListPage = async ({
        
          searchParams,
        }: {
          searchParams: {[key: string]: string | undefined};
        }) => {
          const {page, ...queryParams} = searchParams;
        
          const p = page ? parseInt(page) : 1;
        
          // url params condition
          const query: Prisma.SubjectWhereInput = {}
          if (queryParams){
            for (const [key, value] of Object.entries(queryParams)){
              if (value !== undefined){
                 switch(key) {
                    case "search": 
                    query.name = {contains: value, mode: "insensitive"}
                    break;
                 }     
                }
             
            }
          }
           const [data, count] = await prisma.$transaction([
             prisma.subject.findMany({
              where: query,
            include: {
              teachers: true,
            },
            take: ITEM_PER_PAGE,
            skip: ITEM_PER_PAGE *(p -1),
           }),
            prisma.subject.count({where: query}),
           ])
  return (
    <div className='flex-1 bg-white rounded-md p-4 m-4 mt-0'>
        {/* top */}
        <div className='flex items-center justify-between'>
            <h1 className='hidden md:block font-semibold text-lg'>All Subjects</h1>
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
                <>
                    <FormModal table='subject' type='create' />
                  
                </>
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

export default SubjectListPage