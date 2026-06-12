import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

export function PostCompose() {
  return (
    <Card>
      <CardContent className="flex items-center gap-6">
        <Avatar size="lg">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Dialog>
          <DialogTrigger className="h-auto w-full py-4 text-left text-lg">
            What's on your mind, John?
          </DialogTrigger>

          <DialogContent className="md:max-w-xl">
            <DialogHeader>
              <DialogTitle>Create Post</DialogTitle>
            </DialogHeader>

            <div className="mt-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div>
                  <p className="font-semibold">John Doe</p>
                  <p className="text-sm text-muted-foreground">@john.doe</p>
                </div>
              </div>

              <Textarea
                className="mt-4 min-h-40 border-0 shadow-none focus-visible:ring-0"
                placeholder="Share something..."
              />

              <div className="mt-4 flex justify-end">
                <Button>Post</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
