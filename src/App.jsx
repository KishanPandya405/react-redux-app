
import './App.css'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './Features/auth/Login'
import ProductCrud from './Products/ProductCrud'
import ProductList from './Products/ProductList'

export default function App() {
  

  return (
   <Routes>
    <Route path="/" element={<Login />} />
    <Route path= "/products" element= {
      <ProtectedRoute>
        <ProductList />
        <ProductCrud />
      </ProtectedRoute >
    }
    />
   </Routes>
  )
}


