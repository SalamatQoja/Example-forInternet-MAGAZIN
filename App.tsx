import './App.css';
import ProductPage from './page/ProductsPage';
import Layout from './layout/layout';
import { Route, Routes } from 'react-router-dom';
import LoginPage from './components/Login';
import ProductDetailPage from './page/ProductDetailPage';
import RegisterForm from './components/RegisterPage';
import OtpVerifyPage from './components/OtpVerify';
import CartPage from './page/CartPage';

function App() {
 
  return (
    <>
      <Layout>
        <Routes>
          <Route path='/' element={<ProductPage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/product/:id' element={<ProductDetailPage />} />
          <Route path='/signUp' element={<RegisterForm />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/verify-otp' element={<OtpVerifyPage />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
