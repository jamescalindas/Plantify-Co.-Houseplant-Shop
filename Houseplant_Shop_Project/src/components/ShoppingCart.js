
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementItem, decrementItem, deleteItem } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function ShoppingCart() {
  const items = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const totalPrice = useSelector(state => state.cart.totalPrice);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div style={{padding:'20px'}}>
      <h2>Shopping Cart</h2>
      <p>Total items: {totalQuantity}</p>
      <p>Total cost: ${totalPrice}</p>
      {Object.values(items).map(item => (
        <div key={item.id} style={{border:'1px solid #ccc', padding:'10px', marginBottom:'10px'}}>
          <img src={item.thumbnail} alt={item.name} />
          <p>{item.name}</p>
          <p>Unit price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <button onClick={()=>dispatch(incrementItem(item.id))}>+</button>
          <button onClick={()=>dispatch(decrementItem(item.id))}>-</button>
          <button onClick={()=>dispatch(deleteItem(item.id))}>Delete</button>
        </div>
      ))}
      <button onClick={()=>alert('Coming Soon')}>Checkout</button>
      <button onClick={()=>navigate('/products')}>Continue Shopping</button>
    </div>
  );
}

export default ShoppingCart;
