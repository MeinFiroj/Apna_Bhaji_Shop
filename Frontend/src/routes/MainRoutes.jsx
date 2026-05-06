import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Orders from '../pages/Orders'
import AllItemsPage from '../pages/AllItemsPage'
import SingleItemDisplay from '../pages/SingleItemDisplay'

const MainRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/orders' element={<Orders/>} />


        <Route path='/categories/:sub-cat' element={<AllItemsPage/>} />
        <Route path='/categories/:sub-cat/:item-id' element={<SingleItemDisplay/>} />

    </Routes>
  )
}

export default MainRoutes