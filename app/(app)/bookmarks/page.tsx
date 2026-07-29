'use client'

import { useState } from 'react'
import { BookmarkList } from '@/components/bookmarks/BookmarkList'
import { BookmarkEmpty } from '@/components/bookmarks/BookmarkEmpty'

export default function BookmarksPage() {
  const [hasBookmarks] = useState(true)

  return (
    <div className="container">
      {hasBookmarks ? <BookmarkList bookmarks={[]} /> : <BookmarkEmpty />}
    </div>
  )
}
