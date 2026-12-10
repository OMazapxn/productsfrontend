import { BrowserRouter, Routes, Route } from 'react-router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ProductsPage from './pages/ProductsPage';
import ProductsFormPage from './pages/ProductsFormPage';
import AllProductsPage from './pages/AllProductsPage';
import SalesPage from './pages/SalesPage';
import NotFound from './pages/NotFound';
import OrdersPage from './pages/OrdersPage';

import Navbar from './components/Navbar';
import Cart from './components/Cart';

import ProtectedRoute from './ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductContext';
import { OrdersProvider } from './context/OrderContext';
import IdValidator from './context/idValidator';

function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
       <OrdersProvider>
        <BrowserRouter>
          <Navbar />
          <main className='container mx-auto px-5'>
            <Routes>
              <Route path='/' element={<HomePage />} />
              <Route path='/login' element={<LoginPage />} />
              <Route path='/register' element={<RegisterPage/>} />
              <Route element={<ProtectedRoute />}>
                <Route path='/profile' element={<ProfilePage />} />
                <Route path='/products' element={<ProductsPage />} />
                <Route path='/add-product' element={<ProductsFormPage />} />
                <Route path='/products/:id' element={ <IdValidator><ProductsFormPage /></IdValidator> } />
                <Route path='/getallproducts' element={<AllProductsPage />} />
                <Route path='/cart' element={<Cart />} />
                <Route path='/sale' element={<SalesPage />} />
                <Route path='/orders' element={ <OrdersPage /> } />
              </Route>
              <Route path='*' element={<NotFound />} />
            </Routes>
          </main>
          <ToastContainer />
        </BrowserRouter>
       </OrdersProvider>
      </ProductsProvider>
    </AuthProvider>
  )
}

export default App;
