import { Badge } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../Redux/slice/productSlice';
import { useEffect, useState } from 'react';

function Header({insideHome}) {

  const dispatch=useDispatch()

  const {wishList}=useSelector(state=>state.WishlistReducer)
    const cart = useSelector(state => state.cartReducer)
  
  const [wishListCount,setWishListCount]=useState(0)
  const[cartCount,setCartCount]=useState(0)

  useEffect(()=>{
    setWishListCount(wishList.length)
    setCartCount(cart.length)
  },[wishList,cart])
  return (
    <Navbar expand="lg" className="bg-body-tertiary fixed-top">
      <Container fluid>
        <Link style={{ textDecoration: 'none' }} to={'/'}><Navbar.Brand> <i class="fa-solid fa-truck me-1"></i> E-cart</Navbar.Brand></Link>
        <Navbar.Toggle aria-controls="navbarScroll" />
        {insideHome && <Form.Control
        onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))}
          type="search"
          placeholder="Search"
          className="ms-5 w-25"
          aria-label="Search"
        />}
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="ms-auto"

          >
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/wishlist'} style={{ color: 'black', textDecoration: 'none', fontWeight: 'bold' }}>
                <i class="fa-solid fa-heart text-danger me-2" ></i>
                Wishlist
                <Badge bg='success rounded ms-2'>{wishListCount}</Badge>

              </Link>
            </Nav.Link>
            <Nav.Link href="#action2">
              <Link to={'/cart'} style={{ color: 'black', textDecoration: 'none', fontWeight: 'bold' }}>
                <i class="fa-solid fa-cart-arrow-down me-2"></i>
                Cart
                <Badge bg='success rounded ms-2'>{cartCount}</Badge>

              </Link>
            </Nav.Link>


          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header