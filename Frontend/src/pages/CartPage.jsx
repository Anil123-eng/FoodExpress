import { useEffect, useState } from 'react'
import {
  getCartItems,
  deleteCartItem,
  updateCartItem
} from '../services/api'
import { useNavigate } from 'react-router-dom'
import './CartPage.css'

function Cart({ onCartUpdated }) {
  const [cartItems, setCartItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
  if (!localStorage.getItem('accessToken')) {
    return
  }

  getCartItems().then(data => {
      console.log('Cart items:', JSON.stringify(data))
      setCartItems(data)
    })
  }, [])

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.menu_item_price) * item.quantity,
    0
  )

  const handleQuantityChange = (cartItem, quantity) => {
    if (quantity < 1) {
      return
    }

    updateCartItem(cartItem.id, quantity).then(data => {
      if (data.quantity) {
        setCartItems(cartItems.map(item =>
          item.id === cartItem.id
            ? { ...item, quantity: data.quantity }
            : item
        ))
        onCartUpdated()
      }
    })
  }

  return (
    <section className="page-container">
      <h2 className="cart-title">Cart</h2>

      {cartItems.length === 0 ? (
      <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
          <div className="cart-item" key={item.id}>
            <img
               src={item.menu_item_image}
               alt={item.menu_item_name}
               className="cart-item-image"
               onClick={() => navigate(`/menu?item=${item.menu_item}`)}
               style={{ cursor: 'pointer' }}
             />

           <h3 onClick={() => navigate(`/menu?item=${item.menu_item}`)}
              style={{ cursor: 'pointer' }}
            >
             {item.menu_item_name}
           </h3>
            <p>Price: ₹{item.menu_item_price}</p>

            <div className="quantity-controls">
              <button
                type="button"
                className="quantity-button"
                aria-label="Decrease quantity"
                disabled={item.quantity <= 1}
                onClick={() => handleQuantityChange(item, item.quantity - 1)}
              >
                −
              </button>

              <span className="quantity-value">{item.quantity}</span>

              <button
                type="button"
                className="quantity-button"
                aria-label="Increase quantity"
                onClick={() => handleQuantityChange(item, item.quantity + 1)}
              >
                +
              </button>
            </div>

            <p>Subtotal: ₹{(Number(item.menu_item_price) * item.quantity).toFixed(2)}</p>
            <button className="remove-button"
             onClick={() => {
             deleteCartItem(item.id).then(() => {
             setCartItems(cartItems.filter(cartItem => cartItem.id !== item.id))
             onCartUpdated()
              })
            }}>Delete</button>
            <button
             className="order-now-button"
             onClick={() => navigate('/checkout')}
             >
             Order Now
            </button>
          </div>
        ))}

          <h3 className="cart-total">
            Total: ₹{totalAmount.toFixed(2)}
          </h3>
        </>
      )}
    </section>
  )
}

export default Cart