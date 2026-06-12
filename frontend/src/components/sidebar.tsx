import { NavLink } from "react-router"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  BellIcon,
  BookmarksIcon,
  CaretUpDownIcon,
  ChatsCircleIcon,
  GearIcon,
  HouseIcon,
  MagnifyingGlassIcon,
  SignOutIcon,
  UsersIcon,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navItems = [
  {
    label: "Feed",
    to: "/",
    icon: HouseIcon,
  },
  {
    label: "Friends",
    to: "/friends",
    icon: UsersIcon,
  },
  {
    label: "Search",
    to: "/search",
    icon: MagnifyingGlassIcon,
  },
  {
    label: "Chat",
    to: "/chat",
    icon: ChatsCircleIcon,
  },
  {
    label: "Notifications",
    to: "/notifications",
    icon: BellIcon,
  },
  {
    label: "Saved",
    to: "/saved",
    icon: BookmarksIcon,
  },
  {
    label: "Settings",
    to: "/settings",
    icon: GearIcon,
  },
]

export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-96 shrink-0 flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 px-4 py-8">
          <img src="logo.svg" alt="logo" className="w-12" />
          <p className="text-3xl font-bold text-green-600">
            Gr
            <span className="text-green-800">o</span>ve
          </p>
        </div>
        <nav>
          <ul>
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <NavLink to={item.to}>
                    {({ isActive }) => (
                      <div
                        className={[
                          "flex items-center gap-2 rounded-xl p-4 text-xl transition-colors",
                          "hover:bg-accent",
                          isActive && "bg-accent font-medium",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        <Icon
                          size={32}
                          weight={isActive ? "duotone" : "regular"}
                        />
                        {item.label}
                      </div>
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
      <div className="sidebar-footer">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="w-full py-6">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center justify-between gap-2 p-4">
                    <Avatar size="lg">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="">John Doe</p>
                      <p className="text-sm">@john.doe</p>
                    </div>
                  </div>
                  <CaretUpDownIcon size={32} />
                </div>
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem>
                <div className="flex items-center gap-2">
                  <Avatar size="lg">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="">John Doe</p>
                    <p className="text-sm">@john.doe</p>
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive">
                <SignOutIcon size={32} /> Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
