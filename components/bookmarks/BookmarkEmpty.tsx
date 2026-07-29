import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

export function BookmarkEmpty() {
  return (
    <EmptyState
      title="No bookmarks yet"
      description="Save notices and syllabuses to access them quickly later."
      action={<Button variant="outline">Browse Notices</Button>}
    />
  )
}
