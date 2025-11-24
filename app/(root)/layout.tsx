import React from 'react'

const Layout = ({ children } : { children: React.ReactNode}) => {
  return (
    <>
    <p>About Navbar</p>
    {children}
    </>
  )
}

export default Layout