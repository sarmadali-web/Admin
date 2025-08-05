import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ProductList from './components/Products/ProductList';
import OrderList from './components/OrderList';
import UserList from './components/Users/UserList';

function App() {
  return (
    <Router>
    <Sidebar/>
    <main className='ml-60 mt-0 p-6'>
    <Routes>
    <Route path='/userlist' element={<UserList/>}/>
    <Route path='/productlist' element={<ProductList/>}/>
    <Route path='/orderlist' element={<OrderList/>}/>
    </Routes>
    </main>
    </Router>
  )
}

export default App;
