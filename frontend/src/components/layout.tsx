import { Outlet } from "react-router"
import { Sidebar } from "./sidebar"
import { RightSidebar } from "./right-sidebar"

export function RootLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="px-8">
        <Outlet />
      </div>
      <RightSidebar />
    </div>
  )
}
