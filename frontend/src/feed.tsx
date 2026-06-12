import { PostCard } from "./components/post-card"
import { PostCompose } from "./components/post-compose"

export function Feed() {
  return (
    <div className="w-2/3 space-y-4 py-4">
      <PostCompose />
      <PostCard />
      <PostCard />
      <PostCard />
      <PostCard />
      <PostCard />
      <PostCard />
    </div>
  )
}
