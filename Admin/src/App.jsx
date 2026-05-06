import React from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import AdminRoutes from './routes/AdminRoutes'

const App = () => {
  return (
    <div className=''>
      <Header/>
      <div className='flex flex-col md:flex-row items-start'>
        <Sidebar/>
        <AdminRoutes/>
      </div>
    </div>
  )
}

export default App