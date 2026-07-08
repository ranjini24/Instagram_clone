import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    <div className="p-3">
      <Stories />
      <hr className="my-3 text-muted" />
      <Posts />
    </div>
  )
}

export default Feed