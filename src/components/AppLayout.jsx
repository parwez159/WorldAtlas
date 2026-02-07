import React from 'react'
import Footers from './Footers'
import Headers from './Headers'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div>
      <Headers />
      <Outlet />
      <Footers />
    </div>
  )
}

export default AppLayout
