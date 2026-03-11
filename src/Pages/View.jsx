import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishList } from '../Redux/slice/wishListSlice'
import { addToCart } from '../Redux/slice/cartSlice';



function View() {
  const {id}=useParams() // used to get path related info from url
  const [product,setProduct]=useState({})
  const { wishList } = useSelector(state => state.WishlistReducer)
   const  cart  = useSelector(state => state.cartReducer)

  const dispatch = useDispatch()

  useEffect(()=>{
    const allProducts=JSON.parse(localStorage.getItem('allProducts'))
    setProduct(allProducts.find(item=>item.id==id))
  },[])
  // console.log(product);

   // handle add wishlist
    const handleWishList = (product) => {
      const existingProduct = wishList.find(item => item.id == product.id)
  
      if (existingProduct) {
        alert('item already exist')
      }
      else {
        dispatch(addToWishList(product))
        alert('item added')
      }
    }
// handle cart
    const handleCart = (product)=>{
        const existingProduct = cart.find(item => item.id == product.id)
        if(existingProduct){
          dispatch(addToCart(product))
          alert('items added')
        }
        else{
          dispatch(addToCart(product))
          alert('item added')
        }
      }
  
  return (
    <div>
      <Header/>
      <div style={{marginTop:"150px",minHeight:"50vh"}}>
        <div className='row w-100 container'>
          <div className='col-lg-4 mt-1 overflow-hidden'>
            <img src={product.thumbnail} alt="" />
          </div>
          <div className='col-lg-2'></div>         
          
          <div className='col-lg-6 mt-5'>
            <p>product id : {product.id}</p>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <h3>price <span className='text-danger'>  {product.price}</span></h3>
            <div>
               <Button onClick={() => handleWishList(product)}  variant="outline-light"> <i class="fa-solid fa-heart text-danger" ></i></Button>
                      <Button onClick={() => handleCart(product)} variant="outline-light"><i class="fa-solid fa-cart-arrow-down"></i></Button>
            </div>
          </div>
         
         
          
        </div>
       
        
      </div>
    </div>
  )
}

export default View


