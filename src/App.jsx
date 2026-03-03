import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import AdminLogin from './pages/AdminLogin';
import CustomerAuth from './pages/CustomerAuth';
import AdminPanel from './pages/AdminPanel';
import MyOrders from './pages/MyOrders';
import Aboutus from './pages/Aboutus';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"
         element={<Home />} />
         <Route path="/product/:id" 
         element={<ProductDetail/>} />
         <Route path="/admin" 
         element={<AdminLogin/>} />
       <Route path='/customerlogin'
       element={<CustomerAuth/>}/>
       <Route path='/adminpanel'
       element={<AdminPanel/>}/>
       <Route path="/my-orders"
        element={<MyOrders />}/>
        <Route path='/aboutus'
        element={<Aboutus/>}/>
      

        
      </Routes>
    </Router>
  );
}

export default App;