import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  BookmarkSimpleIcon,
  ChatCircleIcon,
  DotsThreeIcon,
  NotePencilIcon,
  RepeatIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TrashIcon,
} from "@phosphor-icons/react"
import { PostGallery } from "./post-gallery"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"
import type { Dialog as DialogType } from "@base-ui/react"

const images = [
  "https://images.unsplash.com/photo-1780668495619-e4067fbc1484?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1780711229729-e9f371e8b602?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1780726624500-8de106966b6f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMnx8fGVufDB8fHx8fA%3D%3D",
  // "https://images.unsplash.com/photo-1777924328355-4c4fcb880f94?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  // "https://images.unsplash.com/photo-1780498178900-11cc901d9eab?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
]

export function PostCard() {
  const [commentDialogOpen, setCommentDialogOpen] = useState(false)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>John Doe</CardTitle>
            <CardDescription>@john.doe &bull; 20m</CardDescription>
          </div>
        </div>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size={"icon-lg"} />}
            >
              <DotsThreeIcon className="size-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <NotePencilIcon size={12} />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                <TrashIcon size={32} />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-[15px] leading-6 wrap-break-word whitespace-pre-wrap">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid culpa
          debitis ipsam. Perferendis esse velit, tempore similique minima,
          reprehenderit autem est quod rem officia aspernatur mollitia numquam
          dolorem sint, explicabo quam neque. Rerum, accusantium. Omnis amet
          tempore placeat ad iure nam nostrum nobis incidunt voluptatum earum
          odio sequi, adipisci dicta.
        </p>
        <div className="mt-2">
          <PostGallery images={images} />
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <div className="flex items-center gap-2">
          <ButtonGroup>
            <Button size={"lg"} variant={"outline"}>
              <ThumbsUpIcon className="size-5" weight="fill" />
              30
            </Button>
            <Button size={"lg"} variant={"outline"}>
              <ThumbsDownIcon className="size-5" />3
            </Button>
          </ButtonGroup>
          <Button
            size={"lg"}
            variant={"ghost"}
            onClick={() => setCommentDialogOpen(true)}
          >
            <PostCommentDialog
              dialogOpen={commentDialogOpen}
              setDialogOpen={setCommentDialogOpen}
            />
            5
          </Button>
          <Button size={"lg"} variant={"ghost"}>
            <RepeatIcon className="size-5" />4
          </Button>{" "}
        </div>

        <Button size="icon-lg" variant={"ghost"}>
          <BookmarkSimpleIcon className="size-5" weight="fill" />
        </Button>
      </CardFooter>
    </Card>
  )
}

function PostCommentDialog({
  dialogOpen,
  setDialogOpen,
}: {
  dialogOpen: boolean
  setDialogOpen: () => void
}) {
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger>
        <ChatCircleIcon className="size-5" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
