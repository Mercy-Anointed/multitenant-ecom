import Link from "next/link"
// import {role} from "@/lib/data"
import {Home, Users, GraduationCap, UserCircle, 
  BookOpen, ClipboardList, FileText, Clipboard, BarChart2,
  Calendar, MessageSquare, Megaphone, Settings, LogOut} from "lucide-react"
import { currentUser } from "@clerk/nextjs/server";


const MenuItems = [
  {
    title: "Menu",
    items: [
      {
        icon: Home,
        label: "Home",
        href: "/",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Users,
        label: "Teachers",
        href: "/list/teachers",
        visible: ["admin", "teacher"],
      },
      {
        icon: GraduationCap,
        label: "Students",
        href: "/list/students",
        visible: ["admin", "teacher"],
      },
      {
        icon: UserCircle,
        label: "Parents",
        href: "/list/parents",
        visible: ["admin", "teacher"],
      },
      {
        icon: BookOpen,
        label: "Subjects",
        href: "/list/subjects",
        visible: ["admin", "teacher"],
      },
      {
        icon: BookOpen,
        label: "Classes",
        href: "/list/classes",
        visible: ["admin", "teacher"],
      },
      {
        icon: ClipboardList,
        label: "Lessons",
        href: "/list/lessons",
        visible: ["admin", "teacher"],
      },
      {
        icon: FileText,
        label: "Exams",
        href: "/list/exams",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Clipboard,
        label: "Assignments",
        href: "/list/assignments",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: BarChart2,
        label: "Results",
        href: "/list/results",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Calendar,
        label: "Attendance",
        href: "/list/attendance",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Calendar,
        label: "Events",
        href: "/list/events",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: MessageSquare,
        label: "Messages",
        href: "/list/messages",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Megaphone,
        label: "Announcements",
        href: "/list/announcements",
        visible: ["admin", "teacher", "parent", "student"],
      },
    ],
  },

  {
    title: "OTHER",
    items: [
      {
        icon: UserCircle,
        label: "Profile",
        href: "/profile",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: Settings,
        label: "Settings",
        href: "/settings",
        visible: ["admin", "teacher", "parent", "student"],
      },
      {
        icon: LogOut,
        label: "Logout",
        href: "/logout",
        visible: ["admin", "teacher", "parent", "student"],
      },
    ],
  },
];


const Menu = async () => {
  const user = await currentUser();
  const role = user?.publicMetadata.role as string;
  
  return <div className="mt-4 text-sm">
    {MenuItems.map((i) => (
      <div key={i.title} className="flex flex-col gap-2">
        <span className="hidden lg:block font-light
         text-gray-400 my-4">{i.title}</span>
        {i.items.map((item) => {
          if (item.visible.includes(role)){
            return (
              <Link 
              href={item.href} 
              key={item.label} 
              className="flex items-center 
              justify-center lg:justify-start gap-4 py-2 md:px-2
               text-gray-500 rounded-md hover:bg-lamaSkyLight">
              <item.icon className="w-5 h-5"/>
              <span className="hidden lg:block">{item.label}</span>
              </Link>
            )
          }    
})}
      </div>
    ))}
  </div>
}
export default Menu