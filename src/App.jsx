import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Profile from './Profile'
import Suggestions from './Suggestions'
import Search from "./Search";

function App({ component }) {
  return (
    <div className=" main-layout-container d-flex vh-100">

      <div className="w20 border-end">
        <Sidebar />
      </div>

      <div className="w50 ">
        {
  component === "feed" ? (
    <Feed />
  ) : component === "profile" ? (
    <Profile />
  ) : (
    <Search />
  )
}
      </div>

      <div className="w30 border-start">
        <Suggestions />
      </div>

    </div>
  )
}

export default App