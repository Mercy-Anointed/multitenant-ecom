"use client"
import { ITEM_PER_PAGE } from '@/lib/settings'
import { useRouter } from 'next/navigation'
import React from 'react'

const Pagination = ({page, count}: {page: number, count: number}) => {
const hasPrev = ITEM_PER_PAGE * (page -1 ) > 0
const hasNext = ITEM_PER_PAGE * (page - 1) + ITEM_PER_PAGE < count

const router = useRouter()
const changePage = (newPage: number) => {
  const params = new URLSearchParams(window.location.search)
  params.set("page", newPage.toString())
  router.push(`${window.location.pathname}?${params}`)
}

  return (
    <div className='flex items-center justify-between p-4 text-gray-500'>
        <button 
        disabled = {!hasPrev} 
         onClick={() => {changePage(page - 1)}}
        className='px-4 py-2 rounded-md bg-slate-200 text-xs font-semibold 
        disabled:opacity-50 disabled:cursor-not-allowed'>
            Prev
        </button>
        <div className='flex items-center gap-2 text-sm'>
          {Array.from({length: Math.ceil(count/ITEM_PER_PAGE)},
          (_,index) => {
            const pageIndex = index + 1
            return <button 
            onClick={() => {changePage(pageIndex)}}
            key={pageIndex} className={`rounded-sm px-2 ${page === pageIndex ? " bg-lamaSky" : ""}`}>
              {pageIndex}
              </button>
          }
        )}

            
            {/* <button className='rounded-sm px-2 '>2</button>
            <button className='rounded-sm px-2 '>3</button>
            ...
            <button className='rounded-sm px-2'>10</button> */}
        </div>
        <button 
        disabled={!hasNext}
         onClick={() => {changePage(page + 1)}}
        className='px-4 py-2 rounded-md bg-slate-200 text-xs font-semibold 
        :disabled:opacity-50 disabled:cursor-not-allowed'>
            Next
        </button>
    </div>
  )
}

export default Pagination