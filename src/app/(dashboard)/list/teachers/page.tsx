import TableSearch from '@/components/TableSearch'
import React from 'react'
import {  SlidersHorizontal, ChevronsUpDown ,  Eye } from 'lucide-react'
import Pagination from '@/components/Pagination'
import Table from '@/components/Table'
import Image from 'next/image'
import Link from 'next/link'
import { role } from '@/lib/data'
import FormModal from '@/components/FormModal'
import { Class, Prisma, Subject, Teacher } from '@prisma/client'
import prisma from '@/lib/prisma'
import { ITEM_PER_PAGE } from '@/lib/settings'

// type Teacher = {
//     id: number;
//     teacherId: string;
//     name: string;
//     email?: string;
//     photo: string;
//     phone: string;
//     subjects: string[];
//     classes: string[];
//     address: string;
// }

type TeacherList = Teacher & { subjects: Subject[] } & {classes: Class[]};

const columns = [
  {
    header: "Info", 
    accessor: "info"},
  {
    header: "Teacher ID", 
    accessor: "teacherId", 
    className: "hidden md:table-cell"
  },
  {header: "Subjects", 
    accessor: "subjects",
    className: "hidden md:table-cell"
},
  {header: "Classes", 
    accessor: "classes",
    className: "hidden md:table-cell"
},
  {header: "Phone", 
    accessor: "phone",
    className: "hidden lg:table-cell"
},
  {header: "Address", 
    accessor: "address",
    className: "hidden lg:table-cell"
},
  {header: "Actions", 
    accessor: "action",
},
]

 const renderRow = (item: TeacherList) => (
        <tr key={item.id} className='border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
            <td className='flex items-center gap-4 p-4'>
                <Image src={item.img || "/noAvatar.png"}
                 alt='' 
                width={40} 
                height={40} 
                className='md:hidden lg:block w-10 h-10 rounded-full object-cover'
                />
                <div className='flex flex-col'>
                    <h3 className='font-semibold'>{item.name}</h3>
                    <p className='text-xs text-gray-500'>{item?.email}</p>
                </div>
            </td>
            <td className='hidden md:table-cell'>{item.username}</td>
            <td className='hidden md:table-cell'>{item.subjects.map(subject=>subject.name).join(",")}</td>
            <td className='hidden md:table-cell'>{item.classes.map(classItem=>classItem.name).join(",")}</td>
             <td className='hidden md:table-cell'>{item.phone}</td>
             <td className='hidden md:table-cell'>{item.address}</td>
             <td>
                <div className='flex items-center gap-2'>
                    <Link href={`/list/teachers/${item.id}`}>
                    <button className='w-7 h-7 items-center justify-center
                     bg-lamaSky  flex rounded-full'>
                         <Eye className="w-6 h-6 text-gray-700" />
                    </button>
                    </Link>
                    {role === "admin" && (
                    //     <button className='w-7 h-7 items-center justify-center
                    //  bg-lamaPurple  flex rounded-full'>
                    //      <Trash className="w-5 h-5" />
                    // </button>
                    <FormModal table='teacher' type='delete' id={item.id}/>
                    )}
                </div>
             </td>
        </tr>
    )

const TeacherListPage = async ({

  searchParams,
}: {
  searchParams: {[key: string]: string | undefined};
}) => {
  const {page, ...queryParams} = searchParams;

  const p = page ? parseInt(page) : 1;

  // url params condition
  const query: Prisma.TeacherWhereInput = {}
  if (queryParams){
    for (const [key, value] of Object.entries(queryParams)){
      if (value !== undefined){
         switch(key) {
          case "classId" : 
            query.lessons = {
              some: {
                classId: parseInt(value)
              }
            };
            break;
            case "search": 
            query.name = {contains: value, mode: "insensitive"}
          
         }     
        }
     
    }
  }
   const [data, count] = await prisma.$transaction([
     prisma.teacher.findMany({
      where: query,
    include: {
      subjects: true,
      classes: true,
    },
    take: ITEM_PER_PAGE,
    skip: ITEM_PER_PAGE *(p -1),
   }),
    prisma.teacher.count({where: query}),
   ])
  
  return (
    <div className='flex-1 bg-white rounded-md p-4 m-4 mt-0'>
        {/* top */}
        <div className='flex items-center justify-between'>
            <h1 className='hidden md:block font-semibold text-lg'>All Teachers</h1>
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
                // <button className='w-8 h-8 flex items-center justify-center bg-lamaYellow rounded-full '>
                // <Plus size={20} stroke="black" />
                // </button> 
                <FormModal table='teacher' type='create'/>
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

export default TeacherListPage