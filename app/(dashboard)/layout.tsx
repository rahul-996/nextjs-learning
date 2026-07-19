import React from 'react'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
        <header>Dashboard Header</header>
        {children}
    </div>
  )
}

export default DashboardLayout