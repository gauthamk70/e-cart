
import './App.css'
// import Header from './Components/Header'
import Footer from './Components/Footer'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import View from './Pages/View'


function App() {

  return (
    <>
      {/* <Header /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/view/:id' element={<View />} />
        {/* requesting an invalid url redirect to home */}
        <Route path='/*' element={<Navigate to={'/'} />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App
