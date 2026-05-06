import {Route, Routes} from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import Orders from '../pages/Orders'
import Products from '../pages/Products'
import Settings from '../pages/Settings'
import Logout from '../pages/Logout'
import DisplayOrder from '../pages/DisplayOrder'
import Sales_Revenue from '../pages/Sales_Revenue'

const AdminRoutes = () => {
  return (
    <Routes>
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/' element={<Dashboard/>} />
        <Route path='/dashboard/:data' element={<Sales_Revenue/>} />
        <Route path='/orders' element={<Orders/>} />
        <Route path='/orders/:data' element={<DisplayOrder/>} />
        <Route path='/products' element={<Products/>} />
        <Route path='/settings' element={<Settings/>} />
        <Route path='/logout' element={<Logout/>} />
    </Routes>
  )
}

export default AdminRoutes