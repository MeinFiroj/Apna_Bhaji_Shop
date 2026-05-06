import React, { useEffect } from 'react'
import MainRoutes from './routes/MainRoutes'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useLocation } from 'react-router-dom'

const App = () => {
  let {pathname} = useLocation()
  useEffect(()=>{
    window.scrollTo(top)
  }, [pathname])

  return (
    <div className='bg-(--light-clr) '>
      <Navbar/>
      <MainRoutes/>
      <Footer/>
    </div>
  )
}

export default App