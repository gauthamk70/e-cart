import React from 'react'
import { Col, Row } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishList } from '../Redux/slice/wishListSlice';
import { addToCart } from '../Redux/slice/cartSlice';



function Wishlist() {
  const { wishList } = useSelector(state => state.WishlistReducer)
     const  cart  = useSelector(state => state.cartReducer)
  const dispatch = useDispatch()

  // handle cart
      const handleCart = (product)=>{
          
            dispatch(addToCart(product))
            alert('item added')
            dispatch(removeFromWishList(product.id))
        
        }
  return (
    <div>
      <Header />
      <div style={{ marginTop: "100px" ,minHeight:"50vh"}} className='container-fluid'>
        <Row>
          {wishList.length > 0 ? wishList.map((product => (
            <Col className='m-3'>
              <Card style={{ width: '18rem' }}>
                <Link> <Card.Img variant="top" src={product.thumbnail} /></Link>
                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text>
                  {product.description.slice(0, 50)}...
                  </Card.Text>
                  <div className='d-flex justify-content-between'>
                    <Button onClick={()=>dispatch(removeFromWishList(product.id))} variant="outline-light"> <i class="fa-solid fa-trash"></i></Button>
                    <Button onClick={() => handleCart(product)} variant="outline-light"><i class="fa-solid fa-cart-arrow-down"></i></Button>

                  </div>

                </Card.Body>
              </Card>
            </Col>

          ))) :
          
          <div className="container py-5">
  <div className="row justify-content-center">
    <div className="col-12 col-md-6 col-lg-4 text-center">
      {/* Container for the image to keep it sized correctly */}
      <div className="mb-4 d-flex justify-content-center">
        <img 
          src="https://www.emp.co.uk/on/demandware.static/Sites-GLB-Site/-/default/dw83986284/images/logos/empty-cart.gif" 
          alt="Empty Wishlist" 
          className="img-fluid" 
          style={{ maxWidth: '250px', filter: 'grayscale(0.2)' }}
        />
      </div>

      {/* Typography and CTA */}
      <h2 className="fw-bold mb-3">Your wishlist is empty</h2>
      <p className="text-secondary mb-4 px-3">
        Seems like you haven't saved any favorites yet. Start exploring and heart the items you love!
      </p>
      
      
    </div>
  </div>
</div>
            
            }
        </Row>
      </div>

    </div>
  )
}

export default Wishlist
