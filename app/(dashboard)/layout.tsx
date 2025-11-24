import React from 'react'

const Layout = ({ children } : { children: React.ReactNode}) => {
  return (
    <>
    <p>Dasboard navbar</p>
    <div>Layout test</div>
    {children}
    </>
  )
}

export default Layout