import React from 'react'
import Header from '../header/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../footer/Footer'
import Section from '../section1/Section'

function Layout() {
  return (
    <div>
      <Header />
      <Section/>
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout
