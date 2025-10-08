import Link from "next/link"
import Image from "next/image";
import Menu from "@/components/Menu";
import Navbar from "@/components/navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="h-screen flex">
    {/* left */}
  
    <div className="h-screen w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14% flex flex-col">
      <Link href="/" className="flex items-center justify-center lg:justify-start gap-2 p-4">
      <Image src="/logo.png" alt="logo" width={32} height={32}/>
        <span className="hidden lg:block font-semibold">SchoolLama</span>
      </Link>

      <div className="flex-1 overflow-scroll">
         <Menu/>
      </div>
     
    </div>

    {/* right */}
    <div className="h-screen w-[86%] md:w-[92%] 
    lg:w-[84%] xl:w-[86%] bg-[#f7f8fA] overflow-scroll p-6 flex flex-col">
      <Navbar/>
    {children}
    </div>
  </div>
}
