import { MagnifyingGlassIcon, UserPlusIcon } from "@phosphor-icons/react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Button } from "@/components/ui/button"

const followSuggestions = [
  {
    name: "John Doe",
    username: "john.doe",
    avatar: "",
  },
  {
    name: "Jane Doe",
    username: "jane.doe",
    avatar:
      "https://images.unsplash.com/photo-1780678839543-1abf5a0b8d71?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Bob Doe",
    username: "bob.doe",
    avatar: "",
  },
]

export function RightSidebar() {
  return (
    <aside className="sticky top-0 h-screen w-125 shrink-0 p-4">
      {/* <InputGroup className="mb-4 h-12 [--radius:9999px]">
        <InputGroupInput className="text-lg" placeholder="Search..." />
        <InputGroupAddon>
          <MagnifyingGlassIcon size={64} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton size={"sm"} variant="secondary">
            Search
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup> */}
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-8">
          <div>
            <div className="flex items-center justify-between">
              <p className="mb-4 text-xl font-semibold">Friend Requests</p>
              <Button variant={"link"}>View all</Button>
            </div>
            <ul>
              {followSuggestions.map((profile) => (
                <li>
                  <Item>
                    <ItemMedia>
                      <Avatar size="lg">
                        <AvatarImage src={profile.avatar} />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{profile.name}</ItemTitle>
                      <ItemDescription>@{profile.username}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button>
                        <UserPlusIcon size={32} />
                        Accept
                      </Button>
                      <Button variant={"outline"}>
                        <UserPlusIcon size={32} />
                        Decline
                      </Button>
                    </ItemActions>
                  </Item>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <p className="mb-4 text-xl font-semibold">Friend Suggestions</p>
              <Button variant={"link"}>See more</Button>
            </div>
            <ul>
              {followSuggestions.map((profile) => (
                <li>
                  <Item>
                    <ItemMedia>
                      <Avatar size="lg">
                        <AvatarImage src={profile.avatar} />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{profile.name}</ItemTitle>
                      <ItemDescription>@{profile.username}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button variant={"outline"}>
                        <UserPlusIcon size={32} />
                        Add Friend
                      </Button>
                    </ItemActions>
                  </Item>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto">
          <div className="flex items-center gap-x-2">
            <div className="rounded-[12px] bg-white p-1.5">
              <img className="w-12" src="comp-logo.svg" alt="" />
            </div>
            <p>
              <span className="text-sm">Grove</span> <br />{" "}
              <span className="text-xs italic">by</span>{" "}
              <span className="font-bold">Monkeys</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
