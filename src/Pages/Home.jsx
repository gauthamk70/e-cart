import React, { useEffect } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../Redux/slice/productSlice';
import wishList, { addToWishList } from '../Redux/slice/wishListSlice'
import { addToCart } from '../Redux/slice/cartSlice';


function Home() {

  const dispatch = useDispatch()
  const { allProducts, error, loading } = useSelector(state => state.productReducer)
  const { wishList } = useSelector(state => state.WishlistReducer)
  const  cart  = useSelector(state => state.cartReducer)


  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  // console.log(allProducts);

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
      <Header insideHome />
      <div style={{ marginTop: "100px",minHeight:"800px" }} className='container-fluid'>
        {loading ? <div className='text-center mt-5'><Spinner animation="border" /></div>
          :
          <Row>
            {
              allProducts.length > 0 ? allProducts.map(product => (
                <Col className='m-3'>
                  <Card style={{ width: '18rem' }} key={product.id}>
                    <Link to={`view/${product.id}`}> <Card.Img variant="top" src={product.thumbnail} /></Link>


                    <Card.Body>
                      <Card.Title>{product.title}</Card.Title>
                      <Card.Text>
                        {product.description.slice(0, 50)}...
                      </Card.Text>
                      <div className='d-flex justify-content-between'>
                        <Button onClick={() => handleWishList(product)} variant="outline-light"> <i class="fa-solid fa-heart text-danger" ></i></Button>
                        <Button onClick={() => handleCart(product)} variant="outline-light"><i class="fa-solid fa-cart-arrow-down"></i></Button>

                      </div>

                    </Card.Body>
                  </Card>
                </Col>
              )) : null}
          </Row>}
      </div>
    </div>
  )
}

export default Home
