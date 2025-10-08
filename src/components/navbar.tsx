import Image from "next/image"
import { Search } from "lucide-react"
import { UserButton } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"


const Navbar = async () => {
    const user = await currentUser();

    return <div className="flex items-center justify-between p-4">
        {/* Search bar */}
        <div className="hidden md:flex items-center justify-center gap-2 text-xs rounded-full 
        ring-[1.5px] ring-gray-300 px-2">
            <Search className="w-5 h-5 text-gray-500"/>
            <input type="text" placeholder="Search..." className="w-[200px] bg-transparent p-2 outline-none" />
        </div>

        {/* icons and user */}
        <div className="flex items-center gap-6 justify-end w-full">
            <div className="bg-white rounded-full w-7 h-7 items-center justify-center cursor-pointer">
                <Image src="https://iconsvg.co/icon/08dbb3cd-15d7-4a0c-8f7f-37efec27fb5e.svg" 
                alt="" width={30} height={30}/>
            </div>
            <div className="bg-white rounded-full w-7 h-7 items-center justify-center cursor-pointer relative ">
               <Image src="/announce.png" alt="" width={46} height={46}/>
               <div className="absolute -top-3 -right-3 w-5 h-5 flex items-center justify-center bg-purple-500  text-white rounded-full text-xs">1</div>
            </div>
            <div className="flex flex-col">
                <span className="text-xs leading-3 font-medium">John Doe</span>
                <span className="text-[10px] text-gray-500 text-right">
                    {user?.publicMetadata.role as string}
                </span>
            </div>
            {/* <Image src="/avatar.png"
            alt="avatar" width={36} height={36} className="rounded-full"/> */}
            <UserButton/>
        </div>    
    </div>
}
export default Navbar